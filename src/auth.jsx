// Login state. Sign-up, sign-in and sign-out go through Neon Auth (see neonAuth.js);
// the app's profile (name, language, alert preference) comes from the FRESHLOOP API.
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api, clearToken } from './api.js';
import { authClient, callAuth } from './neonAuth.js';
import { useI18n } from './i18n.jsx';

const AuthContext = createContext(null);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function fail(code) {
  const err = new Error(code);
  err.code = code;
  return err;
}

export function AuthProvider({ children }) {
  const { setLang } = useI18n();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const applyUser = useCallback(
    (u) => {
      setUser(u);
      if (u?.language) setLang(u.language);
    },
    [setLang]
  );

  // On start-up, restore the Neon Auth session (it survives page reloads) and load the profile.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data } = await authClient.getSession();
        if (!data?.user) return;
        // Signed in with Neon Auth: load the profile. If the API server is still starting or briefly
        // unreachable, try again a few times instead of treating it as "signed out".
        for (let attempt = 1; ; attempt++) {
          try {
            const d = await api('/me');
            if (!cancelled) applyUser(d.user);
            return;
          } catch (err) {
            if (err.status === 401 || attempt >= 4 || cancelled) throw err;
            await new Promise((r) => setTimeout(r, 750 * attempt));
          }
        }
      } catch {
        if (!cancelled) setUser(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [applyUser]);

  useEffect(() => {
    const onLogout = () => setUser(null);
    window.addEventListener('freshloop:logout', onLogout);
    return () => window.removeEventListener('freshloop:logout', onLogout);
  }, []);

  const login = async (email, password) => {
    if (!EMAIL_RE.test(email)) throw fail('invalid_email');
    if (!password) throw fail('wrong_credentials');
    clearToken();
    await callAuth(() => authClient.signIn.email({ email, password }));
    const d = await api('/me');
    applyUser(d.user);
  };

  const register = async (name, email, password, language) => {
    if (!name) throw fail('invalid_name');
    if (!EMAIL_RE.test(email)) throw fail('invalid_email');
    if (password.length < 8) throw fail('weak_password');
    clearToken();
    await callAuth(() => authClient.signUp.email({ name, email, password }));
    // The first API call creates the FRESHLOOP profile; save the language chosen on the sign-up screen.
    const d = await api('/me', { method: 'PATCH', body: { language } });
    applyUser(d.user);
  };

  const updateUser = async (patch) => {
    const d = await api('/me', { method: 'PATCH', body: patch });
    applyUser(d.user);
  };

  const logout = async () => {
    clearToken();
    setUser(null);
    try {
      await authClient.signOut();
    } catch {
      /* already signed out locally */
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
