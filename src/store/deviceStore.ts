import { create } from 'zustand';
import { Device } from '@/types';
import { deviceService } from '@/services/deviceService';
import { storage, STORAGE_KEYS } from '@/utils/storage';

interface DeviceStore {
  devices: Device[];
  selectedDeviceId: string | null;
  isLoading: boolean;
  error: string | null;
  
  fetchDevices: () => Promise<void>;
  refreshDevices: () => Promise<void>;
  getDeviceById: (id: string) => Device | undefined;
  updateDevice: (id: string, updates: Partial<Device>) => void;
  updateDeviceProperty: (id: string, key: string, value: unknown) => void;
  toggleDevice: (id: string) => void;
  selectDevice: (id: string | null) => void;
  clearError: () => void;
  saveDevicesToStorage: (devices: Device[]) => void;
}

export const useDeviceStore = create<DeviceStore>((set, get) => {
  // 从 localStorage 读取保存的设备状态
  const savedDevices = storage.getItem<Device[]>(STORAGE_KEYS.DEVICES);
  
  // 保存设备到 localStorage 的函数
  const saveDevicesToStorage = (devices: Device[]) => {
    storage.setItem(STORAGE_KEYS.DEVICES, devices);
  };

  return {
    devices: savedDevices || [],
    selectedDeviceId: null,
    isLoading: false,
    error: null,
    
    fetchDevices: async () => {
      set({ isLoading: true, error: null });
      try {
        const defaultDevices = await deviceService.getAll();
        let devicesToUse = defaultDevices;
        
        if (savedDevices && savedDevices.length > 0) {
          devicesToUse = savedDevices;
        } else {
          saveDevicesToStorage(defaultDevices);
        }
        
        set({ devices: devicesToUse, isLoading: false });
      } catch (err) {
        set({ error: '获取设备列表失败', isLoading: false });
      }
    },
    
    refreshDevices: async () => {
      set({ isLoading: true, error: null });
      try {
        const devices = await deviceService.getAll();
        saveDevicesToStorage(devices);
        set({ devices, isLoading: false });
      } catch (err) {
        set({ error: '刷新设备列表失败', isLoading: false });
      }
    },
    
    getDeviceById: (id: string) => {
      return get().devices.find(device => device.id === id);
    },
    
    updateDevice: async (id: string, updates: Partial<Device>) => {
      try {
        const updatedDevice = await deviceService.update(id, updates);
        if (updatedDevice) {
          set(state => {
            const newDevices = state.devices.map(device =>
              device.id === id ? updatedDevice! : device
            );
            saveDevicesToStorage(newDevices);
            return { devices: newDevices };
          });
        }
      } catch (err) {
        set({ error: '更新设备失败' });
      }
    },
    
    updateDeviceProperty: (id: string, key: string, value: unknown) => {
      set(state => {
        const newDevices = state.devices.map(device =>
          device.id === id
            ? { 
                ...device, 
                properties: { ...device.properties, [key]: value },
                lastUpdate: new Date().toISOString()
              }
            : device
        );
        saveDevicesToStorage(newDevices);
        return { devices: newDevices };
      });
    },
    
    toggleDevice: async (id: string) => {
      try {
        const toggledDevice = await deviceService.toggle(id);
        if (toggledDevice) {
          set(state => {
            const newDevices = state.devices.map(device =>
              device.id === id ? toggledDevice! : device
            );
            saveDevicesToStorage(newDevices);
            return { devices: newDevices };
          });
        }
      } catch (err) {
        set({ error: '切换设备状态失败' });
      }
    },
    
    selectDevice: (id: string | null) => {
      set({ selectedDeviceId: id });
    },
    
    clearError: () => {
      set({ error: null });
    },
    
    saveDevicesToStorage,
  };
});
