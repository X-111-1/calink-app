import { useDeviceStore } from '@/store';
import { Card } from '@/components/common/Card';
import { Switch } from '@/components/common/Switch';
import { Slider } from '@/components/common/Slider';
import { Button } from '@/components/common/Button';
import { getStatusColor, getStatusText, getDeviceTypeName } from '@/utils/helpers';
import { Lightbulb, Thermometer, Plug, Video, Settings } from 'lucide-react';

export function DeviceDetail() {
  const { selectedDeviceId, getDeviceById, toggleDevice, updateDevice } = useDeviceStore();
  const device = getDeviceById(selectedDeviceId || '');

  if (!device) {
    return (
      <Card className="h-full">
        <div className="flex flex-col items-center justify-center py-16 text-gray-500 dark:text-gray-400">
          <div className="text-6xl mb-4">📱</div>
          <p>选择一个设备查看详情</p>
        </div>
      </Card>
    );
  }

  const handlePowerToggle = () => {
    toggleDevice(device.id);
  };

  const handleBrightnessChange = (value: number) => {
    updateDevice(device.id, {
      properties: { ...device.properties, brightness: value },
    });
  };

  const handleTemperatureChange = (value: number) => {
    updateDevice(device.id, {
      properties: { ...device.properties, temperature: value },
    });
  };

  const isPowerOn = device.properties.power === true;
  const brightness = (device.properties.brightness as number) || 0;
  const temperature = (device.properties.temperature as number) || 22;

  const DeviceIcon = {
    light: Lightbulb,
    thermostat: Thermometer,
    plug: Plug,
    camera: Video,
  }[device.type] || Settings;

  return (
    <Card
      title={device.name}
      subtitle={`${getDeviceTypeName(device.type)} · ${getStatusText(device.status)}`}
      className="h-full"
    >
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div
              className={`
                w-16 h-16 rounded-2xl flex items-center justify-center
                ${isPowerOn ? 'bg-primary-100 dark:bg-primary-900/30' : 'bg-gray-100 dark:bg-gray-700'}
              `}
            >
              <DeviceIcon className={`w-8 h-8 ${isPowerOn ? 'text-primary-600' : 'text-gray-400'}`} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className={`w-3 h-3 rounded-full ${getStatusColor(device.status)}`} />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {getStatusText(device.status)}
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-1">设备 ID: {device.id}</p>
            </div>
          </div>
          <Switch
            checked={isPowerOn}
            onChange={handlePowerToggle}
            disabled={device.status !== 'online'}
          />
        </div>

        <div className="pt-4 border-t border-gray-200 dark:border-dark-border">
          {device.type === 'light' && (
            <Slider
              label="亮度"
              value={brightness}
              onChange={handleBrightnessChange}
              min={0}
              max={100}
              unit="%"
              disabled={!isPowerOn || device.status !== 'online'}
            />
          )}

          {device.type === 'thermostat' && (
            <>
              <Slider
                label="温度"
                value={temperature}
                onChange={handleTemperatureChange}
                min={16}
                max={30}
                unit="°C"
                disabled={!isPowerOn || device.status !== 'online'}
              />
              <div className="mt-4">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  模式
                </p>
                <div className="flex gap-2">
                  {(['cool', 'heat', 'auto', 'fan'] as const).map((mode) => (
                    <Button
                      key={mode}
                      variant={device.properties.mode === mode ? 'primary' : 'secondary'}
                      size="sm"
                      disabled={!isPowerOn || device.status !== 'online'}
                      onClick={() =>
                        updateDevice(device.id, {
                          properties: { ...device.properties, mode },
                        })
                      }
                    >
                      {mode === 'cool' && '❄️ 制冷'}
                      {mode === 'heat' && '🔥 制热'}
                      {mode === 'auto' && '🔄 自动'}
                      {mode === 'fan' && '💨 送风'}
                    </Button>
                  ))}
                </div>
              </div>
            </>
          )}

          {device.type === 'plug' && (
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">功率消耗</span>
                <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">
                  {(device.properties.wattage as number) ?? 0} W
                </span>
              </div>
            </div>
          )}

          {device.type === 'camera' && (
            <div className="space-y-3">
              <Switch
                label="录制"
                checked={device.properties.recording === true}
                onChange={(checked) => {
                  updateDevice(device.id, {
                    properties: { ...device.properties, recording: checked },
                  });
                }}
                disabled={!isPowerOn || device.status !== 'online'}
              />
              <Switch
                label="移动检测"
                checked={device.properties.motionDetected === true}
                onChange={(checked) => {
                  updateDevice(device.id, {
                    properties: { ...device.properties, motionDetected: checked },
                  });
                }}
                disabled={!isPowerOn || device.status !== 'online'}
              />
            </div>
          )}
        </div>

        <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-dark-border">
          <Button variant="secondary" className="flex-1">
            设备信息
          </Button>
          <Button variant="danger" size="sm">
            删除设备
          </Button>
        </div>
      </div>
    </Card>
  );
}

export default DeviceDetail;
