import { useDeviceStore } from '@/store';
import { DeviceCard } from '../DeviceCard';
import { Loading } from '@/components/common/Loading';

export function DeviceList() {
  const { devices, selectedDeviceId, selectDevice, isLoading } = useDeviceStore();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loading text="加载设备中..." />
      </div>
    );
  }

  if (devices.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-gray-500 dark:text-gray-400">
        <div className="text-6xl mb-4">📭</div>
        <p>暂无设备</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {devices.map((device) => (
        <DeviceCard
          key={device.id}
          device={device}
          isSelected={selectedDeviceId === device.id}
          onClick={() => selectDevice(device.id)}
        />
      ))}
    </div>
  );
}

export default DeviceList;
