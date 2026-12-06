const API_BASE = '/api';

class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

function getAccessToken() {
  return localStorage.getItem('access_token');
}

function getRefreshToken() {
  return localStorage.getItem('refresh_token');
}

function setTokens(access, refresh) {
  localStorage.setItem('access_token', access);
  localStorage.setItem('refresh_token', refresh);
}

function clearTokens() {
  localStorage.removeItem('access_token');
  localStorage.removeItem('refresh_token');
}

async function refreshAccessToken() {
  const refresh = getRefreshToken();
  if (!refresh) throw new ApiError('No refresh token', 401);

  const res = await fetch(`${API_BASE}/auth/refresh/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refresh }),
  });

  if (!res.ok) {
    clearTokens();
    throw new ApiError('Token refresh failed', res.status);
  }

  const data = await res.json();
  setTokens(data.access, data.refresh);
  return data.access;
}

async function request(endpoint, options = {}) {
  const access = getAccessToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(access && { Authorization: `Bearer ${access}` }),
    ...options.headers,
  };

  let res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  // Se 401, tentar refresh uma vez
  if (res.status === 401 && access && !options._retry) {
    try {
      const newAccess = await refreshAccessToken();
      const newHeaders = { ...headers, Authorization: `Bearer ${newAccess}` };
      res = await fetch(`${API_BASE}${endpoint}`, {
        ...options,
        headers: newHeaders,
        _retry: true,
      });
    } catch {
      clearTokens();
      window.location.href = '/login';
      throw new ApiError('Session expired', 401);
    }
  }

  let data;
  const contentType = res.headers.get('content-type');
  if (contentType && contentType.includes('application/json')) {
    data = await res.json();
  } else {
    data = await res.text();
  }

  if (!res.ok) {
    const message = data?.detail || data?.message || `HTTP ${res.status}`;
    throw new ApiError(message, res.status, data);
  }

  return data;
}

export const api = {
  // Auth
  login: (username, password) =>
    request('/auth/login/', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),

  verifyToken: (token) =>
    request('/auth/verify/', {
      method: 'POST',
      body: JSON.stringify({ token }),
    }),

  // Usuários
  listUsers: (params = {}) =>
    request(`/usuarios/?${new URLSearchParams(params).toString()}`),
  getUser: (id) => request(`/usuarios/${id}/`),
  getCurrentUser: () => {
    const access = getAccessToken();
    if (!access) return Promise.reject(new ApiError('No token', 401));
    const payload = JSON.parse(atob(access.split('.')[1]));
    return request(`/usuarios/${payload.user_id}/`);
  },
  createUser: (data) => request('/usuarios/', { method: 'POST', body: JSON.stringify(data) }),
  updateUser: (id, data) => request(`/usuarios/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteUser: (id) => request(`/usuarios/${id}/`, { method: 'DELETE' }),

  // Locais
  listLocais: (params = {}) =>
    request(`/locais/?${new URLSearchParams(params).toString()}`),
  getLocal: (id) => request(`/locais/${id}/`),
  createLocal: (data) => request('/locais/', { method: 'POST', body: JSON.stringify(data) }),
  updateLocal: (id, data) => request(`/locais/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteLocal: (id) => request(`/locais/${id}/`, { method: 'DELETE' }),

  // Modelos de equipamento
  listModelosEquipamento: (params = {}) =>
    request(`/modelos-equipamentos/?${new URLSearchParams(params).toString()}`),
  getModeloEquipamento: (id) => request(`/modelos-equipamentos/${id}/`),
  createModeloEquipamento: (data) => request('/modelos-equipamentos/', { method: 'POST', body: JSON.stringify(data) }),
  updateModeloEquipamento: (id, data) => request(`/modelos-equipamentos/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteModeloEquipamento: (id) => request(`/modelos-equipamentos/${id}/`, { method: 'DELETE' }),

  // Microcontroladores
  listMicrocontroladores: (params = {}) =>
    request(`/microcontroladores/?${new URLSearchParams(params).toString()}`),
  getMicrocontrolador: (id) => request(`/microcontroladores/${id}/`),
  createMicrocontrolador: (data) => request('/microcontroladores/', { method: 'POST', body: JSON.stringify(data) }),
  updateMicrocontrolador: (id, data) => request(`/microcontroladores/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteMicrocontrolador: (id) => request(`/microcontroladores/${id}/`, { method: 'DELETE' }),

  // Modelos de sensor
  listModelosSensor: (params = {}) =>
    request(`/modelos-sensores/?${new URLSearchParams(params).toString()}`),
  getModeloSensor: (id) => request(`/modelos-sensores/${id}/`),
  createModeloSensor: (data) => request('/modelos-sensores/', { method: 'POST', body: JSON.stringify(data) }),
  updateModeloSensor: (id, data) => request(`/modelos-sensores/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteModeloSensor: (id) => request(`/modelos-sensores/${id}/`, { method: 'DELETE' }),

  // Sensores
  listSensores: (params = {}) =>
    request(`/sensores/?${new URLSearchParams(params).toString()}`),
  getSensor: (id) => request(`/sensores/${id}/`),
  createSensor: (data) => request('/sensores/', { method: 'POST', body: JSON.stringify(data) }),
  updateSensor: (id, data) => request(`/sensores/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteSensor: (id) => request(`/sensores/${id}/`, { method: 'DELETE' }),
  getSensorResumo: (id, params = {}) =>
    request(`/sensores/${id}/resumo/?${new URLSearchParams(params).toString()}`),

  // Leituras
  listLeituras: (params = {}) =>
    request(`/leituras/?${new URLSearchParams(params).toString()}`),
  getLeitura: (id) => request(`/leituras/${id}/`),
  createLeitura: (data) => request('/leituras/', { method: 'POST', body: JSON.stringify(data) }),
  updateLeitura: (id, data) => request(`/leituras/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteLeitura: (id) => request(`/leituras/${id}/`, { method: 'DELETE' }),

  // Manutenções
  listManutencoes: (params = {}) =>
    request(`/manutencoes/?${new URLSearchParams(params).toString()}`),
  getManutencao: (id) => request(`/manutencoes/${id}/`),
  createManutencao: (data) => request('/manutencoes/', { method: 'POST', body: JSON.stringify(data) }),
  updateManutencao: (id, data) => request(`/manutencoes/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteManutencao: (id) => request(`/manutencoes/${id}/`, { method: 'DELETE' }),

  // Auditoria
  listAuditoria: (params = {}) =>
    request(`/auditoria/?${new URLSearchParams(params).toString()}`),

  // Helpers
  setTokens,
  clearTokens,
  getAccessToken,
  getRefreshToken,
  ApiError,
};

export default api;