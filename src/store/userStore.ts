import { create } from 'zustand';
import { User, UserSettings } from '@/types';
import { userService } from '@/services/userService';
import { storage, STORAGE_KEYS } from '@/utils/storage';

interface UserStore {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  updateSettings: (settings: Partial<UserSettings>) => void;
  fetchUserInfo: () => Promise<void>;
  clearError: () => void;
}

export const useUserStore = create<UserStore>((set) => ({
  user: storage.getItem<User>(STORAGE_KEYS.USER) || null,
  isAuthenticated: !!storage.getItem<string>(STORAGE_KEYS.TOKEN),
  isLoading: false,
  error: null,
  
  login: async (email: string, password: string) => {
    set({ isLoading: true, error: null });
    try {
      const { user, token } = await userService.login({ email, password });
      storage.setItem(STORAGE_KEYS.USER, user);
      storage.setItem(STORAGE_KEYS.TOKEN, token);
      set({ user, isAuthenticated: true, isLoading: false });
    } catch (err) {
      set({ error: (err as Error).message, isLoading: false });
    }
  },
  
  logout: () => {
    storage.removeItem(STORAGE_KEYS.USER);
    storage.removeItem(STORAGE_KEYS.TOKEN);
    set({ user: null, isAuthenticated: false });
  },
  
  updateSettings: async (settings: Partial<UserSettings>) => {
    try {
      const updatedUser = await userService.updateSettings(settings);
      storage.setItem(STORAGE_KEYS.USER, updatedUser);
      set({ user: updatedUser });
    } catch (err) {
      set({ error: '更新设置失败' });
    }
  },
  
  fetchUserInfo: async () => {
    set({ isLoading: true, error: null });
    try {
      const user = await userService.getInfo();
      storage.setItem(STORAGE_KEYS.USER, user);
      set({ user, isAuthenticated: true, isLoading: false });
    } catch (err) {
      set({ error: '获取用户信息失败', isLoading: false });
    }
  },
  
  clearError: () => {
    set({ error: null });
  },
}));
