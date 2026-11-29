import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const login = useCallback(async (username, password) => {
    setError(null);
    try {
      const data = await api.login(username, password);
      api.setTokens(data.access, data.refresh);
      // Decodificar o token para pegar info do usuário (opcional: buscar /usuarios/me/ se existir)
      const payload = JSON.parse(atob(data.access.split('.')[1]));
      const userData = {
        id: payload.user_id,
        username: username,
        tipo_usuario: payload.tipo_usuario || 'USER',
      };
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
      // Verificar se token ainda é válido
      await api.verifyToken(access);
      const payload = JSON.parse(atob(access.split('.')[1]));
      setUser({
        id: payload.user_id,
        username: payload.username,
        tipo_usuario: payload.tipo_usuario || 'USER',
      });
    } catch {
      // Token inválido, tentar refresh
      try {
        const newAccess = await api.refreshAccessToken?.() || (await (async () => {
          const refresh = api.getRefreshToken();
          const res = await fetch('/api/auth/refresh/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ refresh }),
          });
          const data = await res.json();
          api.setTokens(data.access, data.refresh);
          return data.access;
        })());
        const payload = JSON.parse(atob(newAccess.split('.')[1]));
        setUser({
          id: payload.user_id,
          username: payload.username,
          tipo_usuario: payload.tipo_usuario || 'USER',
        });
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

  const isAdmin = user?.tipo_usuario === 'ADMIN' || user?.is_superuser;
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