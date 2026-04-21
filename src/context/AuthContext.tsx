import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import { authService } from '@api/endpoints/auth.service';
import { tokenStore } from '@utils/token';
import { sessionStore, restoreSession } from './authUtils';
import type { AuthUser } from './AuthInterfaces';

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  loading: boolean;
  tokenError: boolean;
  clearTokenError: () => void;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export type { AuthUser };

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [tokenError, setTokenError] = useState(false);

  const doLogout = useCallback(() => {
    tokenStore.clear();
    sessionStore.clear();
    setUser(null);
  }, []);

  useEffect(() => {
    const restored = restoreSession();
    if (restored) setUser(restored);
    setLoading(false);
  }, []);

  useEffect(() => {
    const handler = () => {
      doLogout();
      setTokenError(true);
    };
    window.addEventListener('auth:invalid-token', handler);
    return () => window.removeEventListener('auth:invalid-token', handler);
  }, [doLogout]);

  const login = async (username: string, password: string) => {
    const { payload, accessToken } = await authService.login(username, password);
    tokenStore.set(accessToken);
    sessionStore.save({ accessToken, loggedIn: true });
    setUser(payload as AuthUser);
  };

  const clearTokenError = () => setTokenError(false);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, loading, tokenError, clearTokenError, login, logout: doLogout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider');
  return ctx;
};
