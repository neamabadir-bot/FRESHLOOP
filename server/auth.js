// Sign-in is handled by Neon Auth (managed Better Auth): https://neon.com/docs/auth/overview.md
// The app sends a short-lived Neon Auth JWT ("Authorization: Bearer <jwt>") with every API request.
// This server only verifies that token against the branch's public keys (JWKS); it never sees passwords.
import { createRemoteJWKSet, jwtVerify } from 'jose';

/**
 * Builds a function that verifies a Neon Auth JWT and returns its claims ({ sub, email, name, ... }).
 * baseUrl is the branch's Neon Auth URL, e.g. https://ep-xxx.neonauth.<region>.aws.neon.tech/neondb/auth
 */
export function createNeonAuthVerifier(baseUrl = process.env.NEON_AUTH_BASE_URL) {
  if (!baseUrl) {
    throw new Error(
      'NEON_AUTH_BASE_URL is not set. Copy it from `neon neon-auth status --branch <branch>` into .env (see .env.example).'
    );
  }
  const base = baseUrl.replace(/\/+$/, '');
  const jwks = createRemoteJWKSet(new URL(`${base}/.well-known/jwks.json`));
  // Neon Auth sets both the issuer and the audience to the origin of the Auth URL.
  const origin = new URL(base).origin;
  return async (token) => {
    const { payload } = await jwtVerify(token, jwks, { issuer: origin, audience: origin, algorithms: ['EdDSA'] });
    if (!payload.sub) throw new Error('token_without_subject');
    return payload;
  };
}

/**
 * Express middleware: requires a valid Neon Auth token, then finds (or creates on first visit)
 * the matching row in the app's `users` table and sets req.userId to its id.
 */
export function requireAuth(db, verifyToken) {
  return async (req, res, next) => {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;
    if (!token) return res.status(401).json({ error: 'not_authenticated' });

    let claims;
    try {
      claims = await verifyToken(token);
    } catch {
      return res.status(401).json({ error: 'invalid_token' });
    }
    try {
      const email = String(claims.email ?? '').toLowerCase();
      const name = String(claims.name ?? '').trim() || email.split('@')[0] || 'User';
      // Keep the e-mail in step with Neon Auth; the name is only filled in once (the user can change it in Settings).
      const user = await db.one(
        `INSERT INTO users (auth_user_id, email, name) VALUES ($1, $2, $3)
         ON CONFLICT (auth_user_id) DO UPDATE SET email = EXCLUDED.email
         RETURNING id`,
        [claims.sub, email, name]
      );
      req.userId = user.id;
      next();
    } catch (err) {
      next(err);
    }
  };
}
