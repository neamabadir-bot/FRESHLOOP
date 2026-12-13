// Postgres database on Neon (https://neon.com).
// The server connects with DATABASE_URL (use the *pooled* connection string from the Neon console).
// Tests run the same SQL against PGlite, an in-process Postgres, so they need no network or Neon account.
//
// Both back ends are wrapped in the same small interface:
//   db.query(sql, params)  -> array of rows
//   db.one(sql, params)    -> first row or undefined
//   db.transaction(async (tx) => { await tx.query(...) })
//   db.close()
// Neon's serverless driver speaks the normal Postgres protocol over WebSockets (port 443),
// so it also works on networks that block the usual Postgres port 5432. Its Pool has the same API as node-postgres.
import { Pool, types as pgTypes } from '@neondatabase/serverless';

const DATE_OID = 1082;
const TIMESTAMPTZ_OID = 1184;
const INT8_OID = 20;

// Keep values JSON-friendly and identical to what the app already expects:
//  - DATE stays a 'YYYY-MM-DD' string (no time-zone shifts),
//  - timestamps become ISO strings in UTC,
//  - COUNT(*) and other bigints become numbers.
const parseDate = (v) => v;
const parseTimestamp = (v) => new Date(v).toISOString();
const parseInt8 = (v) => Number(v);

export const SCHEMA = `
-- The app's own profile for each person. Sign-in itself (passwords, sessions) is handled by Neon Auth,
-- which keeps its users in the neon_auth schema; auth_user_id is that user's id (the JWT "sub").
CREATE TABLE IF NOT EXISTS users (
  id            INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  auth_user_id  TEXT UNIQUE,
  email         TEXT NOT NULL,
  name          TEXT NOT NULL,
  notifications_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  language      TEXT NOT NULL DEFAULT 'en',
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);
-- Upgrade databases created before the move to Neon Auth (they had their own password column).
ALTER TABLE users ADD COLUMN IF NOT EXISTS auth_user_id TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS users_auth_user_id_key ON users(auth_user_id);
ALTER TABLE users DROP COLUMN IF EXISTS password_hash;
ALTER TABLE users DROP CONSTRAINT IF EXISTS users_email_key;

CREATE TABLE IF NOT EXISTS receipts (
  id         INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  store      TEXT,
  raw_text   TEXT,
  item_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- One row per food product in the user's personal inventory.
-- Removed products are kept (removed_at set) so consumed/thrown reports are not lost.
CREATE TABLE IF NOT EXISTS items (
  id              INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id         INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  receipt_id      INTEGER REFERENCES receipts(id) ON DELETE SET NULL,
  name            TEXT NOT NULL,
  quantity        DOUBLE PRECISION NOT NULL DEFAULT 1,
  unit            TEXT NOT NULL DEFAULT 'pcs',
  price           DOUBLE PRECISION,
  expiry_date     DATE,              -- entered/confirmed by the user
  expiry_type     TEXT NOT NULL DEFAULT 'use_by' CHECK (expiry_type IN ('use_by','best_before')),
  source          TEXT NOT NULL DEFAULT 'manual' CHECK (source IN ('manual','receipt')),
  last_checked_at TIMESTAMPTZ,       -- last time the user confirmed the remaining quantity
  removed_at      TIMESTAMPTZ,
  removal_type    TEXT CHECK (removal_type IN ('consumed','thrown')),
  removal_reason  TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_items_user ON items(user_id, removed_at);

CREATE TABLE IF NOT EXISTS notifications (
  id          INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  item_id     INTEGER NOT NULL REFERENCES items(id) ON DELETE CASCADE,
  kind        TEXT NOT NULL CHECK (kind IN ('three_days','expiry_day')),
  expiry_date DATE NOT NULL,         -- the date the alert was generated for (re-alert if the date changes)
  read_at     TIMESTAMPTZ,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (item_id, kind, expiry_date)
);
CREATE INDEX IF NOT EXISTS idx_notifications_user ON notifications(user_id, read_at);
`;

function wrap({ query, transaction, close }) {
  const db = {
    query,
    one: async (sql, params) => (await query(sql, params))[0],
    transaction,
    close,
  };
  return db;
}

/** Connects to Neon (or any Postgres) and makes sure the tables exist. */
export async function openDb(connectionString = process.env.DATABASE_URL) {
  if (!connectionString) {
    throw new Error(
      'DATABASE_URL is not set. Copy .env.example to .env and paste the pooled connection string from the Neon console.'
    );
  }
  const types = {
    getTypeParser(oid, format) {
      if (oid === DATE_OID) return parseDate;
      if (oid === TIMESTAMPTZ_OID) return parseTimestamp;
      if (oid === INT8_OID) return parseInt8;
      return pgTypes.getTypeParser(oid, format);
    },
  };
  const pool = new Pool({ connectionString, types, max: 5 });
  // An idle connection can be dropped (for example when Neon scales the compute to zero): log it, don't crash.
  pool.on('error', (err) => console.error('[db] idle connection error:', err.message));
  const run = (client) => async (sql, params = []) => (await client.query(sql, params)).rows;

  const db = wrap({
    query: run(pool),
    async transaction(fn) {
      const client = await pool.connect();
      try {
        await client.query('BEGIN');
        const result = await fn({ query: run(client) });
        await client.query('COMMIT');
        return result;
      } catch (e) {
        await client.query('ROLLBACK');
        throw e;
      } finally {
        client.release();
      }
    },
    close: () => pool.end(),
  });
  await pool.query(SCHEMA);
  return db;
}

/** In-process Postgres for tests (no network). */
export async function openTestDb() {
  const { PGlite } = await import('@electric-sql/pglite');
  const pglite = new PGlite({
    parsers: { [DATE_OID]: parseDate, [TIMESTAMPTZ_OID]: parseTimestamp, [INT8_OID]: parseInt8 },
  });
  await pglite.exec(SCHEMA);
  const run = (client) => async (sql, params = []) => (await client.query(sql, params)).rows;
  return wrap({
    query: run(pglite),
    transaction: (fn) => pglite.transaction((tx) => fn({ query: run(tx) })),
    close: () => pglite.close(),
  });
}
