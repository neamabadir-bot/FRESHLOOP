// FRESHLOOP REST API. createApp(db) is exported separately from index.js so tests can use an in-process Postgres.
import express from 'express';
import { createNeonAuthVerifier, requireAuth } from './auth.js';
import { itemStatus, dueAlertKinds, todayISO } from './expiry.js';
import { matchIngredient, suggestRecipes } from './recipes.js';

export const UNITS = ['pcs', 'kg', 'g', 'L', 'ml', 'pack'];
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function publicUser(u) {
  return {
    id: u.id,
    email: u.email,
    name: u.name,
    notifications_enabled: u.notifications_enabled,
    language: u.language,
  };
}

function withStatus(item, today) {
  return { ...item, ...itemStatus(item, today) };
}

/** Validates item fields. `partial` = only validate fields that are present (for PATCH). */
function validateItem(body, { partial = false } = {}) {
  const out = {};
  const has = (k) => body[k] !== undefined;

  if (!partial || has('name')) {
    const name = String(body.name ?? '').trim();
    if (!name || name.length > 120) return { error: 'invalid_name' };
    out.name = name;
  }
  if (!partial || has('quantity')) {
    const q = body.quantity === undefined ? 1 : Number(body.quantity);
    if (!Number.isFinite(q) || q < 0 || q > 100000) return { error: 'invalid_quantity' };
    out.quantity = q;
  }
  if (!partial || has('unit')) {
    const unit = body.unit ?? 'pcs';
    if (!UNITS.includes(unit)) return { error: 'invalid_unit' };
    out.unit = unit;
  }
  if (!partial || has('price')) {
    const p = body.price === null || body.price === '' || body.price === undefined ? null : Number(body.price);
    if (p !== null && (!Number.isFinite(p) || p < 0)) return { error: 'invalid_price' };
    out.price = p;
  }
  if (!partial || has('expiry_date')) {
    const d = body.expiry_date || null;
    if (d !== null && (!DATE_RE.test(d) || Number.isNaN(Date.parse(d)))) return { error: 'invalid_expiry_date' };
    out.expiry_date = d;
  }
  if (!partial || has('expiry_type')) {
    const t = body.expiry_type ?? 'use_by';
    if (!['use_by', 'best_before'].includes(t)) return { error: 'invalid_expiry_type' };
    out.expiry_type = t;
  }
  return { value: out };
}

/** Creates any due expiry alerts for the user (only if they chose to receive notifications). */
export async function generateAlerts(db, userId, today = todayISO()) {
  const user = await db.one('SELECT notifications_enabled FROM users WHERE id = $1', [userId]);
  if (!user || !user.notifications_enabled) return 0;
  const items = await db.query(
    'SELECT * FROM items WHERE user_id = $1 AND removed_at IS NULL AND expiry_date IS NOT NULL',
    [userId]
  );
  let created = 0;
  for (const item of items) {
    for (const kind of dueAlertKinds(item, today)) {
      const rows = await db.query(
        `INSERT INTO notifications (user_id, item_id, kind, expiry_date) VALUES ($1, $2, $3, $4)
         ON CONFLICT (item_id, kind, expiry_date) DO NOTHING RETURNING id`,
        [userId, item.id, kind, item.expiry_date]
      );
      created += rows.length;
    }
  }
  return created;
}

const ACTIVE_ORDER = 'ORDER BY expiry_date ASC NULLS LAST, lower(name)';
const MAX_INT = 2147483647;
const toId = (v) => {
  const n = Number(v);
  return Number.isInteger(n) && n > 0 && n <= MAX_INT ? n : null;
};

/**
 * verifyToken checks a Neon Auth JWT and returns its claims. Tests pass a fake one;
 * by default it verifies real tokens against NEON_AUTH_BASE_URL.
 */
export function createApp(db, { today = todayISO, verifyToken } = {}) {
  const verify = verifyToken ?? createNeonAuthVerifier();
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Express 4 does not catch errors from async handlers: pass them on to the error handler.
  const route = (method, path, handler) =>
    app[method](path, (req, res, next) => Promise.resolve(handler(req, res)).catch(next));

  const getItem = async (userId, id) => {
    const n = toId(id);
    if (!n) return undefined;
    return db.one('SELECT * FROM items WHERE id = $1 AND user_id = $2', [n, userId]);
  };
  const getUser = (id) => db.one('SELECT * FROM users WHERE id = $1', [id]);

  // ---------- Auth ----------
  // Sign-up, sign-in and sign-out happen directly between the app and Neon Auth.
  // Every /api route below needs a valid Neon Auth token.
  app.use('/api', requireAuth(db, verify));

  // ---------- Profile & settings ----------
  route('get', '/api/me', async (req, res) => {
    const user = await getUser(req.userId);
    if (!user) return res.status(401).json({ error: 'not_authenticated' });
    res.json({ user: publicUser(user) });
  });

  route('patch', '/api/me', async (req, res) => {
    const user = await getUser(req.userId);
    if (!user) return res.status(401).json({ error: 'not_authenticated' });
    const name = req.body.name !== undefined ? String(req.body.name).trim() : user.name;
    if (!name) return res.status(400).json({ error: 'invalid_name' });
    const notif =
      req.body.notifications_enabled !== undefined ? !!req.body.notifications_enabled : user.notifications_enabled;
    const language = ['en', 'he'].includes(req.body.language) ? req.body.language : user.language;
    const updated = await db.one(
      'UPDATE users SET name = $1, notifications_enabled = $2, language = $3 WHERE id = $4 RETURNING *',
      [name, notif, language, req.userId]
    );
    res.json({ user: publicUser(updated) });
  });

  // ---------- Inventory ----------
  route('get', '/api/items', async (req, res) => {
    const t = today();
    if (req.query.view === 'history') {
      const rows = await db.query(
        'SELECT * FROM items WHERE user_id = $1 AND removed_at IS NOT NULL ORDER BY removed_at DESC LIMIT 200',
        [req.userId]
      );
      return res.json({ items: rows.map((i) => withStatus(i, t)) });
    }
    const rows = await db.query(`SELECT * FROM items WHERE user_id = $1 AND removed_at IS NULL ${ACTIVE_ORDER}`, [
      req.userId,
    ]);
    res.json({ items: rows.map((i) => withStatus(i, t)) });
  });

  route('get', '/api/items/:id', async (req, res) => {
    const item = await getItem(req.userId, req.params.id);
    if (!item) return res.status(404).json({ error: 'not_found' });
    res.json({ item: withStatus(item, today()) });
  });

  route('post', '/api/items', async (req, res) => {
    const { value, error } = validateItem(req.body);
    if (error) return res.status(400).json({ error });
    const item = await db.one(
      `INSERT INTO items (user_id, name, quantity, unit, price, expiry_date, expiry_type, source)
       VALUES ($1, $2, $3, $4, $5, $6, $7, 'manual') RETURNING *`,
      [req.userId, value.name, value.quantity, value.unit, value.price, value.expiry_date, value.expiry_type]
    );
    res.status(201).json({ item: withStatus(item, today()) });
  });

  // Update details / quantity. `checked: true` records that the user checked the remaining quantity.
  route('patch', '/api/items/:id', async (req, res) => {
    const item = await getItem(req.userId, req.params.id);
    if (!item) return res.status(404).json({ error: 'not_found' });
    if (item.removed_at) return res.status(409).json({ error: 'item_removed' });
    const { value, error } = validateItem(req.body, { partial: true });
    if (error) return res.status(400).json({ error });
    const next = { ...item, ...value };
    const checked = !!req.body.checked;
    const updated = await db.transaction(async (tx) => {
      const [row] = await tx.query(
        `UPDATE items SET name = $1, quantity = $2, unit = $3, price = $4, expiry_date = $5, expiry_type = $6,
           last_checked_at = CASE WHEN $7::boolean THEN now() ELSE last_checked_at END, updated_at = now()
         WHERE id = $8 RETURNING *`,
        [next.name, next.quantity, next.unit, next.price, next.expiry_date, next.expiry_type, checked, item.id]
      );
      if (checked) {
        // The "check the remaining quantity" alert has been handled.
        await tx.query(
          `UPDATE notifications SET read_at = now() WHERE item_id = $1 AND kind = 'three_days' AND read_at IS NULL`,
          [item.id]
        );
      }
      return row;
    });
    res.json({ item: withStatus(updated, today()) });
  });

  // Product finished: mark as consumed or thrown away. The reason is optional (spec section 6).
  route('post', '/api/items/:id/remove', async (req, res) => {
    const item = await getItem(req.userId, req.params.id);
    if (!item) return res.status(404).json({ error: 'not_found' });
    if (item.removed_at) return res.status(409).json({ error: 'item_removed' });
    const type = req.body.type;
    if (!['consumed', 'thrown'].includes(type)) return res.status(400).json({ error: 'invalid_removal_type' });
    const reason = req.body.reason ? String(req.body.reason).trim().slice(0, 200) : null;
    const updated = await db.transaction(async (tx) => {
      const [row] = await tx.query(
        `UPDATE items SET removed_at = now(), removal_type = $1, removal_reason = $2, updated_at = now()
         WHERE id = $3 RETURNING *`,
        [type, reason, item.id]
      );
      await tx.query('UPDATE notifications SET read_at = now() WHERE item_id = $1 AND read_at IS NULL', [item.id]);
      return row;
    });
    res.json({ item: withStatus(updated, today()) });
  });

  // Delete an item that was added by mistake (not counted as consumed or thrown).
  route('delete', '/api/items/:id', async (req, res) => {
    const item = await getItem(req.userId, req.params.id);
    if (!item) return res.status(404).json({ error: 'not_found' });
    await db.query('DELETE FROM items WHERE id = $1', [item.id]);
    res.status(204).end();
  });

  // ---------- Receipts ----------
  // Called only after the user reviewed and confirmed the recognised products (spec section 5).
  route('post', '/api/receipts', async (req, res) => {
    const list = Array.isArray(req.body.items) ? req.body.items : [];
    if (list.length === 0) return res.status(400).json({ error: 'no_items' });
    if (list.length > 100) return res.status(400).json({ error: 'too_many_items' });
    const validated = [];
    for (const raw of list) {
      const { value, error } = validateItem(raw);
      if (error) return res.status(400).json({ error });
      validated.push(value);
    }
    const store = req.body.store ? String(req.body.store).slice(0, 120) : null;
    const rawText = req.body.raw_text ? String(req.body.raw_text).slice(0, 20000) : null;
    const receiptId = await db.transaction(async (tx) => {
      const [receipt] = await tx.query(
        'INSERT INTO receipts (user_id, store, raw_text, item_count) VALUES ($1, $2, $3, $4) RETURNING id',
        [req.userId, store, rawText, validated.length]
      );
      for (const v of validated) {
        await tx.query(
          `INSERT INTO items (user_id, receipt_id, name, quantity, unit, price, expiry_date, expiry_type, source)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'receipt')`,
          [req.userId, receipt.id, v.name, v.quantity, v.unit, v.price, v.expiry_date, v.expiry_type]
        );
      }
      return receipt.id;
    });
    res.status(201).json({ receipt_id: receiptId, added: validated.length });
  });

  // ---------- Dashboard ----------
  route('get', '/api/dashboard', async (req, res) => {
    const t = today();
    await generateAlerts(db, req.userId, t);
    const items = (
      await db.query(`SELECT * FROM items WHERE user_id = $1 AND removed_at IS NULL ${ACTIVE_ORDER}`, [req.userId])
    ).map((i) => withStatus(i, t));
    const count = (s) => items.filter((i) => i.status === s).length;
    const { n: unread } = await db.one(
      'SELECT COUNT(*)::int AS n FROM notifications WHERE user_id = $1 AND read_at IS NULL',
      [req.userId]
    );
    res.json({
      counts: {
        total: items.length,
        expiring: count('expiring'),
        needs_check: count('needs_check'),
        no_date: count('no_date'),
      },
      attention: items.filter((i) => i.status === 'needs_check' || i.status === 'expiring'),
      no_date: items.filter((i) => i.status === 'no_date').slice(0, 5),
      inventory: items.slice(0, 8),
      unread_notifications: unread,
    });
  });

  // ---------- Recipes ----------
  const recipesFor = async (userId) => {
    const t = today();
    const rows = await db.query(`SELECT * FROM items WHERE user_id = $1 AND removed_at IS NULL ${ACTIVE_ORDER}`, [userId]);
    return suggestRecipes(rows.map((i) => withStatus(i, t)));
  };

  // All suggestions, or with ?item=<id> only those that use that product.
  route('get', '/api/recipes', async (req, res) => {
    const result = await recipesFor(req.userId);
    if (req.query.item !== undefined) {
      const item = await getItem(req.userId, req.query.item);
      if (!item) return res.status(404).json({ error: 'not_found' });
      const key = matchIngredient(item.name);
      result.recipes = result.recipes.filter((r) => r.ingredients.some((i) => i.key === key && i.item));
    }
    res.json(result);
  });

  route('get', '/api/recipes/:id', async (req, res) => {
    const recipe = (await recipesFor(req.userId)).recipes.find((r) => r.id === req.params.id);
    if (!recipe) return res.status(404).json({ error: 'not_found' });
    res.json({ recipe });
  });

  // ---------- Notifications ----------
  route('get', '/api/notifications', async (req, res) => {
    await generateAlerts(db, req.userId, today());
    const rows = await db.query(
      `SELECT n.id, n.kind, n.expiry_date, n.read_at, n.created_at, n.item_id,
              i.name AS item_name, i.expiry_type, i.removed_at
       FROM notifications n JOIN items i ON i.id = n.item_id
       WHERE n.user_id = $1 ORDER BY n.created_at DESC, n.id DESC LIMIT 100`,
      [req.userId]
    );
    res.json({ notifications: rows, unread: rows.filter((r) => !r.read_at).length });
  });

  route('post', '/api/notifications/read', async (req, res) => {
    // A list of ids marks only those alerts as read; no list marks all of them.
    if (Array.isArray(req.body.ids) && req.body.ids.length) {
      const ids = req.body.ids.map(toId).filter(Boolean);
      await db.query(
        'UPDATE notifications SET read_at = now() WHERE id = ANY($1::int[]) AND user_id = $2 AND read_at IS NULL',
        [ids, req.userId]
      );
    } else {
      await db.query('UPDATE notifications SET read_at = now() WHERE user_id = $1 AND read_at IS NULL', [req.userId]);
    }
    res.json({ ok: true });
  });

  app.use('/api', (req, res) => res.status(404).json({ error: 'not_found' }));

  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: 'server_error' });
  });

  return app;
}
