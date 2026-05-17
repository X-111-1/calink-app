import { Device } from '@/types';
import { getStatusColor, getStatusText, formatTime, getDeviceTypeName } from '@/utils/helpers';
import { Card } from '@/components/common/Card';

interface DeviceCardProps {
  device: Device;
  isSelected?: boolean;
  onClick: () => void;
}

export function DeviceCard({ device, isSelected, onClick }: DeviceCardProps) {
  const isPowerOn = device.properties.power === true;

  return (
    <Card
      onClick={onClick}
      title={device.name}
      subtitle={`${getDeviceTypeName(device.type)} · ${getStatusText(device.status)}`}
      elevation={isSelected ? 2 : 1}
      className={`
        transition-all duration-200
        ${isSelected ? 'ring-2 ring-primary-500' : ''}
        ${device.status === 'offline' ? 'opacity-60' : ''}
      `}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div
            className={`
              w-14 h-14 rounded-xl flex items-center justify-center text-3xl
              ${isPowerOn ? 'bg-primary-100 dark:bg-primary-900/30' : 'bg-gray-100 dark:bg-gray-700'}
            `}
          >
            {device.icon}
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full ${getStatusColor(device.status)}`} />
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {getStatusText(device.status)}
              </span>
            </div>
            <p className="text-xs text-gray-400">
              更新于 {formatTime(device.lastUpdate)}
            </p>
          </div>
        </div>
        <div
          className={`
            px-3 py-1 rounded-full text-xs font-medium
            ${isPowerOn
              ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
              : 'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400'
            }
          `}
        >
          {isPowerOn ? '运行中' : '已关闭'}
        </div>
      </div>
    </Card>
  );
}

export default DeviceCard;
