import axios from 'axios';

function resolveApiBaseUrl(rawUrl) {
  if (!rawUrl || !rawUrl.trim()) return '/api';
  const trimmed = rawUrl.trim().replace(/\/+$/, '');
  return trimmed === '/api' || trimmed.endsWith('/api')
    ? trimmed
    : `${trimmed}/api`;
}

const api = axios.create({
  baseURL: resolveApiBaseUrl(import.meta.env.VITE_API_URL),
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach JWT token automatically if admin is logged in
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('smilix_admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
