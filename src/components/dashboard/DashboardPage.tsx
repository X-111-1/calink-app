import { Lightbulb, Thermometer, Plug, Camera, AlertCircle, Bell, Play, Pause, Square, MoreHorizontal, Maximize2 } from 'lucide-react';
import { useState } from 'react';
import { useDeviceStore } from '@/store';
import { Device } from '@/types';

const deviceIcons = {
  light: Lightbulb,
  thermostat: Thermometer,
  plug: Plug,
  camera: Camera,
};

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

function ConfirmDialog({ isOpen, title, message, onConfirm, onCancel }: ConfirmDialogProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-[#1C1C1E] rounded-2xl w-full max-w-sm p-6 backdrop-blur-lg shadow-xl">
        <h3 className="text-lg font-semibold text-black dark:text-white mb-2">{title}</h3>
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">{message}</p>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-3 rounded-xl bg-gray-200 dark:bg-gray-700 text-black dark:text-white font-medium text-sm hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            取消
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-3 rounded-xl bg-[#007AFF] text-white font-medium text-sm hover:bg-[#0066CC] transition-colors"
          >
            确认
          </button>
        </div>
      </div>
    </div>
  );
}

function ProgressRing({ progress, status }: { progress: number; status: string }) {
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative flex flex-col items-center justify-center">
      <svg width="180" height="180" className="transform -rotate-90">
        <circle
          cx="90"
          cy="90"
          r={radius}
          stroke="#E5E5EA"
          strokeWidth="8"
          fill="none"
          className="dark:stroke-[#3A3A3C]"
        />
        <circle
          cx="90"
          cy="90"
          r={radius}
          stroke="#007AFF"
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-500"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-5xl font-bold text-black dark:text-white">{progress}%</span>
        <span className="text-sm text-[#6C6C70] dark:text-gray-400 mt-1">{status}</span>
      </div>
    </div>
  );
}

function MetricCard({ icon: Icon, label, value, unit }: { icon: React.ElementType; label: string; value: string | number; unit: string }) {
  return (
    <div className="bg-[#F2F2F7] dark:bg-[#1C1C1E] rounded-xl p-4 backdrop-blur-lg transition-colors duration-300">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-[#007AFF]/10 dark:bg-[#007AFF]/20 flex items-center justify-center">
          <Icon className="w-5 h-5 text-[#007AFF]" />
        </div>
        <div>
          <p className="text-xs text-[#6C6C70] dark:text-gray-500">{label}</p>
          <p className="text-xl font-semibold text-black dark:text-white">
            {value}
            <span className="text-sm font-normal text-[#6C6C70] dark:text-gray-400 ml-1">{unit}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function VideoPreview() {
  return (
    <div className="relative bg-[#F2F2F7] dark:bg-[#1C1C1E] rounded-xl overflow-hidden backdrop-blur-lg transition-colors duration-300">
      <div className="aspect-video bg-gray-300 dark:bg-gray-800 flex items-center justify-center">
        <button className="w-16 h-16 rounded-full bg-white/50 dark:bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/70 dark:hover:bg-white/20 transition-colors">
          <Play className="w-8 h-8 text-[#007AFF] ml-1" fill="#007AFF" />
        </button>
      </div>
      <button className="absolute bottom-3 right-3 w-8 h-8 rounded-lg bg-black/30 dark:bg-black/50 flex items-center justify-center">
        <Maximize2 className="w-4 h-4 text-white" />
      </button>
      <div className="p-3">
        <p className="text-sm text-[#6C6C70] dark:text-gray-400">实时预览</p>
      </div>
    </div>
  );
}

function DeviceListItem({ device, isSelected, onClick }: { device: Device; isSelected: boolean; onClick: () => void }) {
  const Icon = deviceIcons[device.type] || AlertCircle;

  const statusColor = {
    online: 'bg-green-500',
    offline: 'bg-gray-400',
    error: 'bg-red-500',
  };

  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 p-4 rounded-xl transition-all ${
        isSelected ? 'bg-[#007AFF]/10' : 'bg-[#F2F2F7] dark:bg-[#1C1C1E] hover:bg-gray-200 dark:hover:bg-[#2C2C2E]'
      } backdrop-blur-lg transition-colors duration-300`}
    >
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${device.status === 'online' ? 'bg-[#007AFF]/10' : 'bg-gray-200 dark:bg-gray-700'}`}>
        <Icon className={`w-5 h-5 ${device.status === 'online' ? 'text-[#007AFF]' : 'text-[#6C6C70] dark:text-gray-400'}`} />
      </div>
      <div className="flex-1 text-left">
        <p className="font-medium text-black dark:text-white">{device.name}</p>
        <div className="flex items-center gap-2 mt-0.5">
          <span className={`w-1.5 h-1.5 rounded-full ${statusColor[device.status]}`}></span>
          <span className="text-xs text-[#6C6C70] dark:text-gray-400">
            {device.status === 'online' ? '在线' : device.status === 'error' ? '异常' : '离线'}
          </span>
        </div>
      </div>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#6C6C70] dark:text-gray-500">
        <path d="M9 18l6-6-6-6" />
      </svg>
    </button>
  );
}

export function DashboardPage() {
  const { devices, selectedDeviceId, selectDevice, updateDeviceProperty } = useDeviceStore();
  const [confirmDialog, setConfirmDialog] = useState<{ isOpen: boolean; type: 'pause' | 'stop' }>({ isOpen: false, type: 'pause' });

  const selectedDevice = devices.find(d => d.id === selectedDeviceId) || devices[0];

  if (!selectedDevice) {
    return (
      <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center">
        <p className="text-[#6C6C70] dark:text-gray-400">暂无设备</p>
      </div>
    );
  }

  const props = selectedDevice.properties as Record<string, number | boolean>;
  const isPowerOn = props.power === true;
  const progress = selectedDevice.type === 'light' ? (props.brightness as number) || 0 : 100;
  const status = isPowerOn ? '运行中' : '已暂停';

  const handlePause = () => {
    setConfirmDialog({ isOpen: true, type: 'pause' });
  };

  const handleStop = () => {
    setConfirmDialog({ isOpen: true, type: 'stop' });
  };

  const confirmAction = () => {
    if (confirmDialog.type === 'pause') {
      updateDeviceProperty(selectedDevice.id, 'power', !isPowerOn);
    } else {
      updateDeviceProperty(selectedDevice.id, 'power', false);
      if (selectedDevice.type === 'light') {
        updateDeviceProperty(selectedDevice.id, 'brightness', 0);
      }
    }
    setConfirmDialog({ isOpen: false, type: 'pause' });
  };

  const getMetrics = () => {
    const p = props as Record<string, unknown>;
    switch (selectedDevice.type) {
      case 'light':
        return [
          { icon: Thermometer, label: '色温', value: (p.colorTemp as number) || 4500, unit: 'K' },
          { icon: Plug, label: '功耗', value: (((p.brightness as number) || 0) * 0.11).toFixed(1), unit: 'W' },
        ];
      case 'thermostat':
        return [
          { icon: Thermometer, label: '温度', value: (p.temperature as number) || 22, unit: '°C' },
          { icon: Plug, label: '湿度', value: (p.humidity as number) || 60, unit: '%' },
        ];
      case 'plug':
        return [
          { icon: Plug, label: '功率', value: (p.wattage as number) || 0, unit: 'W' },
          { icon: Thermometer, label: '电压', value: (p.voltage as number) || 220, unit: 'V' },
        ];
      case 'camera':
        return [
          { icon: Camera, label: '分辨率', value: (p.resolution as string) || '1080p', unit: '' },
          { icon: Plug, label: '存储', value: (p.storageUsed as number) || 128, unit: 'GB' },
        ];
      default:
        return [];
    }
  };

  const metrics = getMetrics();

  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white pb-24 transition-colors duration-300">
      <div className="p-4">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#007AFF]/10 dark:bg-[#007AFF]/20 flex items-center justify-center">
              {(() => {
                const Icon = deviceIcons[selectedDevice.type] || AlertCircle;
                return <Icon className="w-6 h-6 text-[#007AFF]" />;
              })()}
            </div>
            <div>
              <h1 className="text-xl font-semibold text-black dark:text-white">{selectedDevice.name}</h1>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-sm text-green-600 dark:text-green-400">在线</span>
              </div>
            </div>
          </div>
          <button className="w-10 h-10 rounded-xl bg-[#F2F2F7] dark:bg-[#1C1C1E] flex items-center justify-center hover:bg-gray-200 dark:hover:bg-[#2C2C2E] transition-colors">
            <Bell className="w-5 h-5 text-[#6C6C70] dark:text-gray-400" />
          </button>
        </div>

        <div className="flex justify-center mb-8">
          <ProgressRing progress={progress} status={status} />
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          {metrics.map((metric, index) => (
            <MetricCard key={index} {...metric} />
          ))}
        </div>

        <VideoPreview />

        <div className="flex gap-3 mt-6">
          <button
            onClick={handlePause}
            className="flex-1 py-3.5 rounded-[20px] bg-[#007AFF] flex items-center justify-center gap-2 hover:bg-[#0066CC] transition-colors"
          >
            {isPowerOn ? <Pause className="w-5 h-5 text-white" /> : <Play className="w-5 h-5 text-white" />}
            <span className="font-medium text-white">{isPowerOn ? '暂停' : '继续'}</span>
          </button>
          <button
            onClick={handleStop}
            className="flex-1 py-3.5 rounded-[20px] bg-[#E5E5EA] dark:bg-[#1C1C1E] flex items-center justify-center gap-2 hover:bg-gray-300 dark:hover:bg-[#2C2C2E] transition-colors border dark:border-gray-700"
          >
            <Square className="w-5 h-5 text-black dark:text-white" />
            <span className="font-medium text-black dark:text-white">停止</span>
          </button>
          <button className="w-14 h-[52px] rounded-[20px] bg-[#E5E5EA] dark:bg-[#1C1C1E] flex items-center justify-center hover:bg-gray-300 dark:hover:bg-[#2C2C2E] transition-colors border dark:border-gray-700">
            <MoreHorizontal className="w-5 h-5 text-black dark:text-white" />
          </button>
        </div>

        <div className="mt-8">
          <h2 className="text-lg font-semibold mb-4 text-black dark:text-white">设备列表</h2>
          <div className="space-y-2">
            {devices.map((device) => (
              <DeviceListItem
                key={device.id}
                device={device}
                isSelected={device.id === selectedDeviceId}
                onClick={() => selectDevice(device.id)}
              />
            ))}
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={confirmDialog.isOpen}
        title={confirmDialog.type === 'pause' ? '确认暂停' : '确认停止'}
        message={confirmDialog.type === 'pause' ? '确定要暂停此设备吗？' : '确定要停止此设备吗？'}
        onConfirm={confirmAction}
        onCancel={() => setConfirmDialog({ isOpen: false, type: 'pause' })}
      />
    </div>
  );
}

export default DashboardPage;
