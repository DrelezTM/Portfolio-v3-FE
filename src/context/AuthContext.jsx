import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api, clearStoredAuth, getStoredToken, setStoredAuth, USER_KEY } from '../lib/api';

const AuthContext = createContext(null);

function readCachedUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readCachedUser);
  const [token, setToken] = useState(getStoredToken);
  const [initializing, setInitializing] = useState(Boolean(getStoredToken()));

  const syncProfile = useCallback(async () => {
    const currentToken = getStoredToken();
    if (!currentToken) {
      setUser(null);
      setToken(null);
      setInitializing(false);
      return;
    }

    try {
      const res = await api.getProfile();
      if (res?.user) {
        setUser(res.user);
        setStoredAuth(currentToken, res.user);
      }
    } catch (err) {
      if (err.status === 401 || err.status === 403) {
        clearStoredAuth();
        setUser(null);
        setToken(null);
      }
    } finally {
      setInitializing(false);
    }
  }, []);

  useEffect(() => {
    syncProfile();
  }, [syncProfile]);

  const login = async (credentials) => {
    const res = await api.login(credentials);
    const accessToken = res?.user?.accessToken;
    const userData = {
      fullname: res?.user?.fullname,
      username: res?.user?.username,
      email: res?.user?.email,
      role: res?.user?.role,
    };
    setStoredAuth(accessToken, userData);
    setToken(accessToken);
    setUser(userData);
    return res;
  };

  const register = async (payload) => {
    const res = await api.register(payload);
    const accessToken = res?.user?.accessToken;
    const userData = {
      fullname: res?.user?.fullname,
      username: res?.user?.username,
      email: res?.user?.email,
      role: res?.user?.role,
    };
    setStoredAuth(accessToken, userData);
    setToken(accessToken);
    setUser(userData);
    return res;
  };

  const logout = async () => {
    try {
      if (getStoredToken()) {
        await api.logout();
      }
    } catch {
      // Clear local session even if token was already expired
    } finally {
      clearStoredAuth();
      setToken(null);
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: Boolean(token && user),
        isAdmin: user?.role === 'admin',
        initializing,
        login,
        register,
        logout,
        refreshUser: syncProfile,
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
