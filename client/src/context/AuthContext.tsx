import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { api } from '../services/api';
import type { AdminProfile } from '../types';

interface AuthContextValue {
  admin: AdminProfile | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  admin: null,
  loading: false,
  login: async () => {},
  logout: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const [admin, setAdmin] = useState<AdminProfile | null>(null);
  const [loading, setLoading] = useState(isAdminRoute);

  useEffect(() => {
    const hasToken = Boolean(sessionStorage.getItem('gcs_admin_token'));
    if (!isAdminRoute && !hasToken) {
      setLoading(false);
      return;
    }

    let active = true;
    setLoading(true);
    api
      .getMe()
      .then((res) => {
        if (active) setAdmin(res.admin);
      })
      .catch(() => {
        if (active) setAdmin(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [isAdminRoute]);

  const login = useCallback(async (email: string, password: string) => {
    const res = await api.login(email, password);
    if (res.token) {
      sessionStorage.setItem('gcs_admin_token', res.token);
    }
    setAdmin(res.admin);
  }, []);

  const logout = useCallback(async () => {
    try {
      await api.logout();
    } finally {
      sessionStorage.removeItem('gcs_admin_token');
      setAdmin(null);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ admin, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
