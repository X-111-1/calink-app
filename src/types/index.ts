export interface Device {
  id: string;
  name: string;
  type: 'light' | 'thermostat' | 'plug' | 'camera';
  status: 'online' | 'offline' | 'error';
  icon: string;
  properties: Record<string, unknown>;
  lastUpdate: string;
}

export interface UserSettings {
  theme: 'light' | 'dark';
  language: 'zh-CN' | 'en-US';
  notificationEnabled: boolean;
  autoRefresh: boolean;
  refreshInterval: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  settings: UserSettings;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export type ThemeMode = 'light' | 'dark';

export type DeviceType = Device['type'];

export type DeviceStatus = Device['status'];
