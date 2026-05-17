import { http } from '@/utils/http';
import { Device, User, LoginCredentials, ApiResponse } from '@/types';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

export const apiClient = {
  devices: {
    getAll: async (): Promise<ApiResponse<Device[]>> => {
      return http.get<ApiResponse<Device[]>>(`${BASE_URL}/devices`);
    },
    getById: async (id: string): Promise<ApiResponse<Device>> => {
      return http.get<ApiResponse<Device>>(`${BASE_URL}/devices/${id}`);
    },
    update: async (id: string, data: Partial<Device>): Promise<ApiResponse<Device>> => {
      return http.put<ApiResponse<Device>>(`${BASE_URL}/devices/${id}`, data);
    },
    toggle: async (id: string): Promise<ApiResponse<Device>> => {
      return http.post<ApiResponse<Device>>(`${BASE_URL}/devices/${id}/toggle`);
    },
    create: async (data: Omit<Device, 'id' | 'lastUpdate'>): Promise<ApiResponse<Device>> => {
      return http.post<ApiResponse<Device>>(`${BASE_URL}/devices`, data);
    },
    delete: async (id: string): Promise<ApiResponse<void>> => {
      return http.delete<ApiResponse<void>>(`${BASE_URL}/devices/${id}`);
    },
  },
  user: {
    login: async (credentials: LoginCredentials): Promise<ApiResponse<{ user: User; token: string }>> => {
      return http.post<ApiResponse<{ user: User; token: string }>>(`${BASE_URL}/user/login`, credentials);
    },
    getInfo: async (): Promise<ApiResponse<User>> => {
      return http.get<ApiResponse<User>>(`${BASE_URL}/user/info`);
    },
    updateSettings: async (settings: Partial<User['settings']>): Promise<ApiResponse<User>> => {
      return http.put<ApiResponse<User>>(`${BASE_URL}/user/settings`, settings);
    },
  },
};

export default apiClient;
