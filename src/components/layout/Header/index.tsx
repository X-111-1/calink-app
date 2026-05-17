import { RefreshCw, Plus, Bell, Search } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { useDeviceStore } from '@/store';

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export function Header({ title, subtitle }: HeaderProps) {
  const { fetchDevices, isLoading } = useDeviceStore();

  return (
    <header className="bg-white dark:bg-dark-card border-b border-gray-200 dark:border-dark-border px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-dark-text">
            {title}
          </h2>
          {subtitle && (
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="搜索设备..."
              className="
                pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-800
                border border-gray-200 dark:border-dark-border
                rounded-lg text-sm text-gray-900 dark:text-dark-text
                placeholder:text-gray-400
                focus:outline-none focus:ring-2 focus:ring-primary-500
              "
            />
          </div>

          <Button
            variant="secondary"
            size="sm"
            onClick={fetchDevices}
            loading={isLoading}
          >
            <RefreshCw className="w-4 h-4" />
            刷新
          </Button>

          <Button size="sm">
            <Plus className="w-4 h-4" />
            添加设备
          </Button>

          <button className="relative p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
