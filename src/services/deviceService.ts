import { Device } from '@/types';
import { mockDevices } from './mockData';

const delay = (ms: number): Promise<void> => new Promise(resolve => setTimeout(resolve, ms));

export const deviceService = {
  getAll: async (): Promise<Device[]> => {
    await delay(500);
    return [...mockDevices];
  },

  getById: async (id: string): Promise<Device | undefined> => {
    await delay(300);
    return mockDevices.find(device => device.id === id);
  },

  update: async (id: string, updates: Partial<Device>): Promise<Device | undefined> => {
    await delay(400);
    const deviceIndex = mockDevices.findIndex(device => device.id === id);
    if (deviceIndex !== -1) {
      mockDevices[deviceIndex] = {
        ...mockDevices[deviceIndex],
        ...updates,
        lastUpdate: new Date().toISOString(),
      };
      return mockDevices[deviceIndex];
    }
    return undefined;
  },

  toggle: async (id: string): Promise<Device | undefined> => {
    await delay(300);
    const deviceIndex = mockDevices.findIndex(device => device.id === id);
    if (deviceIndex !== -1) {
      const currentPower = mockDevices[deviceIndex].properties.power as boolean;
      mockDevices[deviceIndex] = {
        ...mockDevices[deviceIndex],
        properties: {
          ...mockDevices[deviceIndex].properties,
          power: !currentPower,
        },
        lastUpdate: new Date().toISOString(),
      };
      return mockDevices[deviceIndex];
    }
    return undefined;
  },

  create: async (device: Omit<Device, 'id' | 'lastUpdate'>): Promise<Device> => {
    await delay(400);
    const newDevice: Device = {
      ...device,
      id: `dev-${String(mockDevices.length + 1).padStart(3, '0')}`,
      lastUpdate: new Date().toISOString(),
    };
    mockDevices.push(newDevice);
    return newDevice;
  },

  delete: async (id: string): Promise<boolean> => {
    await delay(300);
    const deviceIndex = mockDevices.findIndex(device => device.id === id);
    if (deviceIndex !== -1) {
      mockDevices.splice(deviceIndex, 1);
      return true;
    }
    return false;
  },
};

export default deviceService;
