import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api, ApiError, AuthLoginResponse } from '../services/api';

type AuthUser = AuthLoginResponse['user'];

interface AuthContextValue {
  user: AuthUser | null;
  isInitializing: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  changePassword: (currentPassword: string, password: string, confirmation: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    let active = true;

    const restoreSession = async () => {
      if (!api.hasToken()) {
        setIsInitializing(false);
        return;
      }

      try {
        const response = await api.getProfile();
        if (active) setUser(response.data);
      } catch {
        api.clearToken();
      } finally {
        if (active) setIsInitializing(false);
      }
    };

    restoreSession();
    const handleUnauthorized = () => setUser(null);
    window.addEventListener('simap:unauthorized', handleUnauthorized);

    return () => {
      active = false;
      window.removeEventListener('simap:unauthorized', handleUnauthorized);
    };
  }, []);

  const value = useMemo<AuthContextValue>(() => ({
    user,
    isInitializing,
    login: async (username, password) => {
      const response = await api.login(username, password);
      setUser(response.data.user);
    },
    logout: async () => {
      try {
        await api.logout();
      } catch (error) {
        if (!(error instanceof ApiError) || error.status !== 401) throw error;
      } finally {
        api.clearToken();
        setUser(null);
      }
    },
    changePassword: async (currentPassword, password, confirmation) => {
      const response = await api.changePassword(currentPassword, password, confirmation);
      setUser(response.data.user);
    },
  }), [user, isInitializing]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextValue => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
