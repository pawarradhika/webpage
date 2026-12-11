import axios from 'axios';

const configuredApiUrl = (import.meta.env.VITE_API_URL || '').trim();
const API_BASE_URL = configuredApiUrl || (import.meta.env.DEV ? 'http://localhost:5000/api' : '');

export const isBackendConfigured = Boolean(API_BASE_URL);

const api = axios.create({
  baseURL: API_BASE_URL || undefined,
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  if (!API_BASE_URL) {
    const err = new Error(
      'Backend API is not deployed yet. Configure VITE_API_URL to connect your Express + PostgreSQL server.'
    );
    err.isBackendUnconfigured = true;
    err.response = {
      status: 503,
      data: {
        code: 'BACKEND_NOT_DEPLOYED',
        message:
          'Backend API is not deployed yet. Configure VITE_API_URL to enable login, database saves, predictions, and payments.',
      },
    };
    return Promise.reject(err);
  }

  const token = localStorage.getItem('nextorbit_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const currentToken = localStorage.getItem('nextorbit_token');
      if (currentToken && !error.config?.url?.includes('/auth/login')) {
        localStorage.removeItem('nextorbit_token');
      }
    }
    return Promise.reject(error);
  }
);

export function getApiOrigin() {
  return API_BASE_URL ? API_BASE_URL.replace(/\/api\/?$/, '') : '';
}

export function extractErrorMessage(err, fallback = 'Something went wrong. Please try again.') {
  return err?.response?.data?.message || err?.message || fallback;
}

export default api;
