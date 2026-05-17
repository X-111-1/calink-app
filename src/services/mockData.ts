import { Device, User } from '@/types';

export const mockDevices: Device[] = [
  {
    id: 'dev-001',
    name: '客厅灯',
    type: 'light',
    status: 'online',
    icon: '💡',
    properties: { 
      power: true,
      brightness: 75, 
      color: '#ffffff', 
      colorTemp: 4500,
    },
    lastUpdate: new Date().toISOString(),
  },
  {
    id: 'dev-002',
    name: '智能空调',
    type: 'thermostat',
    status: 'online',
    icon: '❄️',
    properties: { 
      power: true,
      temperature: 22, 
      targetTemp: 24,
      mode: 'cool' as const, 
      humidity: 60,
    },
    lastUpdate: new Date(Date.now() - 120000).toISOString(),
  },
  {
    id: 'dev-003',
    name: '卧室插座',
    type: 'plug',
    status: 'offline',
    icon: '🔌',
    properties: { 
      power: false, 
      wattage: 0,
      voltage: 220,
      current: 0,
      todayEnergy: 0.5,
    },
    lastUpdate: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: 'dev-004',
    name: '门口摄像头',
    type: 'camera',
    status: 'online',
    icon: '📷',
    properties: { 
      power: true,
      recording: true, 
      motionDetected: false,
      resolution: '1080p',
      storageUsed: 128,
    },
    lastUpdate: new Date().toISOString(),
  },
  {
    id: 'dev-005',
    name: '书房灯',
    type: 'light',
    status: 'error',
    icon: '💡',
    properties: { 
      power: false,
      brightness: 50, 
      color: '#ffaa00', 
      colorTemp: 3000,
    },
    lastUpdate: new Date(Date.now() - 7200000).toISOString(),
  },
  {
    id: 'dev-006',
    name: '厨房插座',
    type: 'plug',
    status: 'online',
    icon: '🔌',
    properties: { 
      power: true, 
      wattage: 150,
      voltage: 220,
      current: 0.68,
      todayEnergy: 2.3,
    },
    lastUpdate: new Date(Date.now() - 600000).toISOString(),
  },
];

export const mockUser: User = {
  id: 'user-001',
  name: '张三',
  email: 'zhangsan@example.com',
  avatar: '',
  settings: {
    theme: 'light',
    language: 'zh-CN',
    notificationEnabled: true,
    autoRefresh: true,
    refreshInterval: 30,
  },
};

export const mockToken = 'mock-jwt-token-12345';
