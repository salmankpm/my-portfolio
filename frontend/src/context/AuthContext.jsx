import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [needsSetup, setNeedsSetup] = useState(false);

  const checkAuth = useCallback(async () => {
    setLoading(true);
    try {
      const setupRes = await api.get('/auth/setup-status');
      const setupRequired = Boolean(setupRes.data?.data?.needsSetup);
      setNeedsSetup(setupRequired);

      if (setupRequired) {
        localStorage.removeItem('sf_admin_token');
        setAdmin(null);
        return;
      }

      const token = localStorage.getItem('sf_admin_token');
      if (!token) {
        setAdmin(null);
        return;
      }

      const meRes = await api.get('/auth/me');
      setAdmin(meRes.data?.data?.admin || null);
    } catch {
      localStorage.removeItem('sf_admin_token');
      setAdmin(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  const setupInitialAdmin = async ({ name, email, password }) => {
    const res = await api.post('/auth/setup', { name, email, password });
    const { token, admin: createdAdmin } = res.data.data;
    localStorage.setItem('sf_admin_token', token);
    setAdmin(createdAdmin);
    setNeedsSetup(false);
    return createdAdmin;
  };

  const login = async ({ email, password }) => {
    const res = await api.post('/auth/login', { email, password });
    const { token, admin: loggedInAdmin } = res.data.data;
    localStorage.setItem('sf_admin_token', token);
    setAdmin(loggedInAdmin);
    return loggedInAdmin;
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } catch {
      // Clear local session regardless
    }
    localStorage.removeItem('sf_admin_token');
    setAdmin(null);
  };

  return (
    <AuthContext.Provider
      value={{
        admin,
        loading,
        needsSetup,
        isAuthenticated: Boolean(admin),
        setupInitialAdmin,
        login,
        logout,
        checkAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
