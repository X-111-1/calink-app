import { Device } from '@/types';

interface DeviceHeaderProps {
  name: string;
  type: Device['type'];
  status: Device['status'];
  icon: string;
}

const statusConfig = {
  online: {
    label: '在线',
    color: 'bg-green-500',
    pulse: 'animate-pulse',
  },
  offline: {
    label: '离线',
    color: 'bg-gray-400',
    pulse: '',
  },
  error: {
    label: '异常',
    color: 'bg-red-500',
    pulse: 'animate-pulse',
  },
};

const typeLabels: Record<Device['type'], string> = {
  light: '灯光',
  thermostat: '温控器',
  plug: '插座',
  camera: '摄像头',
};

export function DeviceHeader({ name, type, status, icon }: DeviceHeaderProps) {
  const statusInfo = statusConfig[status];

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-3xl shadow-lg shadow-primary-500/30">
          {icon}
        </div>
        <div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-dark-text">
            {name}
          </h2>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {typeLabels[type]}
            </span>
            <span className="w-1 h-1 rounded-full bg-gray-400"></span>
            <span className={`text-xs ${status === 'online' ? 'text-green-600 dark:text-green-400' : status === 'error' ? 'text-red-600 dark:text-red-400' : 'text-gray-500'}`}>
              {statusInfo.label}
            </span>
          </div>
        </div>
      </div>
      <div className="relative">
        <span className={`w-3 h-3 rounded-full ${statusInfo.color} ${statusInfo.pulse}`}></span>
      </div>
    </div>
  );
}

export default DeviceHeader;
