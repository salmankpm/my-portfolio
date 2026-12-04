import axios from 'axios';

const PRODUCTION_API_URL = 'https://portfoliobackend-blond.vercel.app/api';

function resolveApiBaseUrl() {
  const configured = (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '');
  const isLocalHost =
    typeof window !== 'undefined' &&
    ['localhost', '127.0.0.1'].includes(window.location.hostname);

  if (configured) {
    if (!isLocalHost && /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?/i.test(configured)) {
      return PRODUCTION_API_URL;
    }
    return configured;
  }

  return import.meta.env.PROD || !isLocalHost ? PRODUCTION_API_URL : '/api';
}

export const API_BASE_URL = resolveApiBaseUrl();

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  timeout: 20000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('sf_admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error?.response?.data?.message ||
      (error?.code === 'ERR_NETWORK'
        ? 'Unable to reach the backend server. Please verify backend deployment & CORS settings.'
        : error?.message) ||
      'An unexpected network error occurred.';
    return Promise.reject(new Error(message));
  }
);

export default api;
