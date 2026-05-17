import { Device } from '@/types';

interface DeviceListItemProps {
  device: Device;
  isSelected: boolean;
  onClick: () => void;
}

const statusConfig = {
  online: {
    color: 'bg-green-500',
    label: '在线',
  },
  offline: {
    color: 'bg-gray-400',
    label: '离线',
  },
  error: {
    color: 'bg-red-500',
    label: '异常',
  },
};

const typeLabels: Record<Device['type'], string> = {
  light: '灯光',
  thermostat: '温控器',
  plug: '插座',
  camera: '摄像头',
};

export function DeviceListItem({ device, isSelected, onClick }: DeviceListItemProps) {
  const statusInfo = statusConfig[device.status];

  return (
    <button
      onClick={onClick}
      className={`
        w-full flex items-center gap-3 p-3 rounded-xl
        transition-all duration-200
        focus:outline-none
        ${
          isSelected
            ? 'bg-primary-50 dark:bg-primary-900/20 ring-2 ring-primary-500'
            : 'bg-white dark:bg-dark-card hover:bg-gray-50 dark:hover:bg-gray-800'
        }
      `}
    >
      <div
        className={`
          w-12 h-12 rounded-xl flex items-center justify-center text-2xl
          ${device.status === 'online' ? 'bg-gradient-to-br from-primary-400 to-primary-600' : 'bg-gray-200 dark:bg-gray-700'}
        `}
      >
        {device.icon}
      </div>
      <div className="flex-1 text-left">
        <div className="flex items-center justify-between">
          <h3 className="font-medium text-gray-900 dark:text-dark-text">
            {device.name}
          </h3>
          <span className={`w-2 h-2 rounded-full ${statusInfo.color}`}></span>
        </div>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {typeLabels[device.type]}
          </span>
          <span className="text-xs text-gray-400">|</span>
          <span
            className={`text-xs ${
              device.status === 'online'
                ? 'text-green-600 dark:text-green-400'
                : device.status === 'error'
                ? 'text-red-600 dark:text-red-400'
                : 'text-gray-500'
            }`}
          >
            {statusInfo.label}
          </span>
        </div>
      </div>
    </button>
  );
}

export default DeviceListItem;
