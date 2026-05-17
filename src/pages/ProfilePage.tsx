import { useNavigate } from 'react-router-dom';
import { Monitor, Clock, Download, Package, Bell, Settings, User, ChevronRight } from 'lucide-react';
import { useThemeStore } from '@/store';

interface MenuItem {
  icon: React.ElementType;
  label: string;
  path?: string;
  badge?: number;
}

const menuItems: MenuItem[] = [
  { icon: Monitor, label: '我的打印机' },
  { icon: Clock, label: '打印历史' },
  { icon: Download, label: '下载管理' },
  { icon: Package, label: '耗材管理' },
  { icon: Bell, label: '消息通知', badge: 3 },
];

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center">
      <div className="text-center">
        <p className="text-xl font-semibold text-black dark:text-white mb-2">{title}</p>
        <p className="text-sm text-[#6C6C70] dark:text-gray-400">功能开发中...</p>
      </div>
    </div>
  );
}

export function SettingsPage() {
  const navigate = useNavigate();
  const { mode, toggleTheme } = useThemeStore();

  return (
    <div className="min-h-screen bg-white dark:bg-black pb-20 transition-colors duration-300">
      <div className="p-4">
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-xl bg-[#F2F2F7] dark:bg-[#1C1C1E] flex items-center justify-center hover:bg-gray-200 dark:hover:bg-[#2C2C2E] transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-black dark:text-white rotate-180" />
          </button>
          <h1 className="text-2xl font-bold text-black dark:text-white">设置</h1>
        </div>

        <div className="bg-[#F2F2F7] dark:bg-[#1C1C1E] rounded-xl overflow-hidden">
          <div className="px-4 py-4 border-b border-black/10 dark:border-white/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#007AFF]/10 dark:bg-[#007AFF]/20 flex items-center justify-center">
                  <Settings className="w-5 h-5 text-[#007AFF]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-black dark:text-white">外观</p>
                  <p className="text-xs text-[#6C6C70] dark:text-gray-500">深色模式</p>
                </div>
              </div>
              <button
                onClick={toggleTheme}
                className={`
                  relative w-11 h-6 rounded-full transition-colors duration-300
                  ${mode === 'dark' ? 'bg-[#007AFF]' : 'bg-gray-400'}
                `}
              >
                <span
                  className={`
                    absolute top-1 w-4 h-4 rounded-full bg-white transition-transform duration-300
                    ${mode === 'dark' ? 'left-6' : 'left-1'}
                  `}
                />
              </button>
            </div>
          </div>

          <div className="divide-y divide-black/10 dark:divide-white/10">
            {[
              { icon: Bell, label: '消息通知', value: '' },
              { icon: User, label: '个人信息', value: '' },
              { icon: Monitor, label: '账号安全', value: '' },
            ].map((item, index) => (
              <button
                key={index}
                className="w-full flex items-center justify-between px-4 py-4 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <item.icon className="w-5 h-5 text-[#6C6C70] dark:text-[#8E8E93]" />
                  <span className="text-sm font-medium text-black dark:text-white">{item.label}</span>
                </div>
                <ChevronRight className="w-5 h-5 text-[#6C6C70] dark:text-[#8E8E93]" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProfilePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white dark:bg-black pb-20 transition-colors duration-300">
      <div className="p-4">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-black dark:text-white">我的</h1>
        </div>

        <div className="bg-[#F2F2F7] dark:bg-[#1C1C1E] rounded-xl p-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gray-300 dark:bg-gray-700 flex items-center justify-center">
              <User className="w-8 h-8 text-gray-500 dark:text-gray-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-semibold text-black dark:text-white">拓竹玩家</h2>
                <span className="px-2 py-0.5 bg-[#007AFF]/10 dark:bg-[#007AFF]/20 text-[#007AFF] text-xs font-medium rounded">LV.5</span>
              </div>
              <p className="text-sm text-[#6C6C70] dark:text-gray-400 mt-1">ID: 888888</p>
            </div>
          </div>
        </div>

        <div className="bg-[#F2F2F7] dark:bg-[#1C1C1E] rounded-xl overflow-hidden mb-6">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={() => item.path ? navigate(item.path) : {}}
              className={`
                w-full flex items-center justify-between px-4 py-4
                hover:bg-black/5 dark:hover:bg-white/5 transition-colors
                ${index !== menuItems.length - 1 ? 'border-b border-black/10 dark:border-white/10' : ''}
              `}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#007AFF]/10 dark:bg-[#007AFF]/20 flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-[#007AFF]" />
                </div>
                <span className="text-sm font-medium text-black dark:text-white">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {item.badge && (
                  <span className="px-2 py-0.5 bg-red-500 text-white text-xs font-medium rounded-full">
                    {item.badge}
                  </span>
                )}
                <ChevronRight className="w-5 h-5 text-[#6C6C70] dark:text-[#8E8E93]" />
              </div>
            </button>
          ))}
        </div>

        <div className="bg-[#F2F2F7] dark:bg-[#1C1C1E] rounded-xl overflow-hidden">
          <button
            onClick={() => navigate('/settings')}
            className="w-full flex items-center justify-between px-4 py-4 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#007AFF]/10 dark:bg-[#007AFF]/20 flex items-center justify-center">
                <Settings className="w-5 h-5 text-[#007AFF]" />
              </div>
              <span className="text-sm font-medium text-black dark:text-white">设置</span>
            </div>
            <ChevronRight className="w-5 h-5 text-[#6C6C70] dark:text-[#8E8E93]" />
          </button>
        </div>
      </div>
    </div>
  );
}

export { PlaceholderPage };
export default ProfilePage;
