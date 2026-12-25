// Neon Auth client (managed Better Auth): https://neon.com/docs/auth/quick-start/react.md
// Sign-up, sign-in, sign-out and the session are handled by Neon Auth directly from the browser.
// The app's own API only receives a short-lived Neon Auth token (JWT) with each request.
import { createAuthClient } from '@neon/auth';

const url = import.meta.env.VITE_NEON_AUTH_URL;
if (!url) {
  // Shown in the browser console during development if .env is missing the setting.
  console.error('VITE_NEON_AUTH_URL is not set. Add the branch Auth URL to .env (see .env.example).');
}

export const authClient = createAuthClient(url);

// Neon Auth / Better Auth error codes -> the app's own message keys (see err_* in i18n.jsx).
const ERROR_CODES = {
  INVALID_EMAIL_OR_PASSWORD: 'wrong_credentials',
  INVALID_PASSWORD: 'wrong_credentials',
  USER_NOT_FOUND: 'wrong_credentials',
  USER_ALREADY_EXISTS: 'email_taken',
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: 'email_taken',
  PASSWORD_TOO_SHORT: 'weak_password',
  INVALID_EMAIL: 'invalid_email',
  TOO_MANY_REQUESTS: 'too_many_attempts',
};

/** Turns a Neon Auth error (returned or thrown) into an Error with an app message code. */
export function authError(error) {
  // A thrown AuthApiError keeps Better Auth's original code in error.error.code.
  const code = error?.error?.code ?? error?.code;
  const status = error?.status ?? error?.error?.status;
  const err = new Error(error?.message || 'auth_error');
  err.code = ERROR_CODES[code] || (status === 429 ? 'too_many_attempts' : status ? 'generic' : 'network');
  return err;
}

/** Runs a Neon Auth call and throws an app error if it failed (the SDK may return or throw errors). */
export async function callAuth(fn) {
  let result;
  try {
    result = await fn();
  } catch (e) {
    throw authError(e);
  }
  if (result?.error) throw authError(result.error);
  return result?.data;
}
