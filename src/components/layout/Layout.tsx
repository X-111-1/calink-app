import { Sidebar } from './Sidebar';
import { Header } from './Header';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
  headerTitle: string;
  headerSubtitle?: string;
}

const tabTitles: Record<string, { title: string; subtitle?: string }> = {
  home: { title: '设备列表', subtitle: '管理您的智能设备' },
  dashboard: { title: '控制面板', subtitle: '实时监控与控制' },
  settings: { title: '系统设置', subtitle: '配置应用参数' },
};

export function Layout({
  children,
  activeTab,
  onTabChange,
  headerTitle,
  headerSubtitle,
}: LayoutProps) {
  const tabInfo = tabTitles[activeTab] || { title: headerTitle, subtitle: headerSubtitle };

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-dark-bg">
      <Sidebar activeTab={activeTab} onTabChange={onTabChange} />
      <div className="flex-1 flex flex-col">
        <Header
          title={tabInfo.title || headerTitle}
          subtitle={tabInfo.subtitle || headerSubtitle}
        />
        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

export default Layout;
