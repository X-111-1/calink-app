import { User, LoginCredentials, UserSettings } from '@/types';
import { mockUser, mockToken } from './mockData';

const delay = (ms: number): Promise<void> => new Promise(resolve => setTimeout(resolve, ms));

export const userService = {
  login: async (credentials: LoginCredentials): Promise<{ user: User; token: string }> => {
    await delay(800);
    if (credentials.email === 'zhangsan@example.com' && credentials.password === '123456') {
      return { user: { ...mockUser }, token: mockToken };
    }
    throw new Error('邮箱或密码错误');
  },

  getInfo: async (): Promise<User> => {
    await delay(300);
    return { ...mockUser };
  },

  updateSettings: async (settings: Partial<UserSettings>): Promise<User> => {
    await delay(400);
    mockUser.settings = { ...mockUser.settings, ...settings };
    return { ...mockUser };
  },
};

export default userService;
