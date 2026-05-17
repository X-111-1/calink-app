import { useLocation, useNavigate } from 'react-router-dom';
import { useThemeStore } from '@/store';

interface NavItem {
  path: string;
  label: string;
  icon: React.ReactNode;
}

export function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const { mode } = useThemeStore();

  const navItems: NavItem[] = [
    {
      path: '/',
      label: '设备',
      icon: (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      ),
    },
    {
      path: '/models',
      label: '模型库',
      icon: (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
          <line x1="12" y1="22.08" x2="12" y2="12" />
        </svg>
      ),
    },
    {
      path: '/profile',
      label: '我的',
      icon: (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      ),
    },
  ];

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const navBgColor = mode === 'dark' ? 'rgba(28, 28, 30, 0.9)' : 'rgba(255, 255, 255, 0.9)';

  return (
    <nav
      className="
        fixed bottom-0 left-0 right-0
        h-14
        flex items-center justify-around
        z-50
        border-t
        dark:border-white/10 border-black/10
        transition-colors duration-300
        safe-area-bottom
      "
      style={{
        backgroundColor: navBgColor,
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      }}
    >
      {navItems.map((item) => {
        const active = isActive(item.path);
        return (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className="
              flex flex-col items-center justify-center
              flex-1 h-full
              transition-all duration-300
              focus:outline-none
              select-none
            "
          >
            <div
              className={`
                transition-colors duration-300
                ${active ? 'text-[#007AFF]' : 'dark:text-[#8E8E93] text-[#6C6C70]'}
              `}
            >
              {item.icon}
            </div>
            <span
              className={`
                text-xs mt-1
                font-medium
                transition-colors duration-300
                ${active ? 'text-[#007AFF]' : 'dark:text-[#8E8E93] text-[#6C6C70]'}
              `}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

export default BottomNav;
