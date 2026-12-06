import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

async function fetchUserFromToken(access) {
  const payload = JSON.parse(atob(access.split('.')[1]));
  const userData = await api.getUser(payload.user_id);
  return {
    id: userData.id,
    username: userData.username,
    first_name: userData.first_name,
    last_name: userData.last_name,
    email: userData.email,
    tipo_usuario: userData.tipo_usuario || 'USER',
    foto_perfil: userData.foto_perfil,
  };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const login = useCallback(async (username, password) => {
    setError(null);
    try {
      const data = await api.login(username, password);
      api.setTokens(data.access, data.refresh);
      const userData = await fetchUserFromToken(data.access);
      setUser(userData);
      return userData;
    } catch (err) {
      setError(err.message || 'Erro ao fazer login');
      throw err;
    }
  }, []);

  const logout = useCallback(() => {
    api.clearTokens();
    setUser(null);
  }, []);

  const checkAuth = useCallback(async () => {
    const access = api.getAccessToken();
    if (!access) {
      setLoading(false);
      return;
    }
    try {
      await api.verifyToken(access);
      const userData = await fetchUserFromToken(access);
      setUser(userData);
    } catch {
      try {
        const refresh = api.getRefreshToken();
        const res = await fetch('/api/auth/refresh/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refresh }),
        });
        const data = await res.json();
        api.setTokens(data.access, data.refresh);
        const userData = await fetchUserFromToken(data.access);
        setUser(userData);
      } catch {
        api.clearTokens();
        setUser(null);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  const isAdmin = user?.tipo_usuario === 'ADMIN';
  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, error, isAdmin, isAuthenticated, setError }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider');
  }
  return context;
}