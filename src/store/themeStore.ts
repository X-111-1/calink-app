import { create } from 'zustand';
import { ThemeMode } from '@/types';
import { storage, STORAGE_KEYS } from '@/utils/storage';

interface ThemeStore {
  mode: ThemeMode;
  primaryColor: string;
  accentColor: string;
  
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
  setPrimaryColor: (color: string) => void;
}

export const useThemeStore = create<ThemeStore>((set, get) => {
  const savedTheme = storage.getItem<ThemeMode>(STORAGE_KEYS.THEME) || 'light';
  
  const updateDOMTheme = (mode: ThemeMode) => {
    const html = document.documentElement;
    if (mode === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  };
  
  updateDOMTheme(savedTheme);
  
  return {
    mode: savedTheme,
    primaryColor: '#3b82f6',
    accentColor: '#10b981',
    
    toggleTheme: () => {
      const currentMode = get().mode;
      const newMode: ThemeMode = currentMode === 'light' ? 'dark' : 'light';
      storage.setItem(STORAGE_KEYS.THEME, newMode);
      updateDOMTheme(newMode);
      set({ mode: newMode });
    },
    
    setTheme: (mode: ThemeMode) => {
      storage.setItem(STORAGE_KEYS.THEME, mode);
      updateDOMTheme(mode);
      set({ mode });
    },
    
    setPrimaryColor: (color: string) => {
      set({ primaryColor: color });
    },
  };
});
