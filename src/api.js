// Small fetch wrapper for the FRESHLOOP API. Every request carries the signed-in user's Neon Auth token.
import { authClient } from './neonAuth.js';

// Neon Auth tokens are valid for 15 minutes; reuse one until a minute before it expires.
let cached = null; // { token, exp }

function expiryOf(token) {
  try {
    return JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).exp || 0;
  } catch {
    return 0;
  }
}

const isJwt = (t) => typeof t === 'string' && t.split('.').length === 3;

export async function getToken() {
  if (cached && cached.exp - 60 > Date.now() / 1000) return cached.token;
  cached = null;
  // @neon/auth puts the Neon Auth JWT in session.token (it refreshes and caches it itself);
  // other SDK versions return it from token() as data.token.
  const { data } = await authClient.getSession();
  let token = data?.session?.token;
  if (!isJwt(token)) token = (await authClient.token())?.data?.token;
  if (!isJwt(token)) return null;
  cached = { token, exp: expiryOf(token) };
  return cached.token;
}

export const clearToken = () => {
  cached = null;
};

export class ApiError extends Error {
  constructor(code, status) {
    super(code);
    this.code = code;
    this.status = status;
  }
}

export async function api(path, { method = 'GET', body } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  let token = null;
  try {
    token = await getToken();
  } catch {
    throw new ApiError('network', 0);
  }
  if (token) headers.Authorization = `Bearer ${token}`;
  let res;
  try {
    res = await fetch(`/api${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined });
  } catch {
    throw new ApiError('network', 0);
  }
  if (res.status === 401 && token) {
    clearToken();
    window.dispatchEvent(new Event('freshloop:logout'));
  }
  if (res.status === 204) return null;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(data.error || 'generic', res.status);
  return data;
}
