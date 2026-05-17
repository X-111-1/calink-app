import axios, { AxiosInstance, AxiosResponse, AxiosError } from 'axios';

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

const api: AxiosInstance = axios.create({
  baseURL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response.data;
  },
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
    }
    return Promise.reject(error);
  }
);

export const http = {
  get: async <T>(url: string, params?: Record<string, unknown>): Promise<T> => {
    return api.get(url, { params });
  },
  post: async <T>(url: string, data?: unknown): Promise<T> => {
    return api.post(url, data);
  },
  put: async <T>(url: string, data?: unknown): Promise<T> => {
    return api.put(url, data);
  },
  delete: async <T>(url: string): Promise<T> => {
    return api.delete(url);
  },
};

export default api;
