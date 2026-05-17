import { Switch } from '@/components/common/Switch';
import { Slider } from '@/components/common/Slider';

interface DeviceControlsProps {
  isPowerOn: boolean;
  onPowerToggle: () => void;
  brightness?: number;
  onBrightnessChange?: (value: number) => void;
  temperature?: number;
  onTemperatureChange?: (value: number) => void;
}

export function DeviceControls({
  isPowerOn,
  onPowerToggle,
  brightness,
  onBrightnessChange,
  temperature,
  onTemperatureChange,
}: DeviceControlsProps) {
  return (
    <div className="space-y-6 pt-4 border-t border-gray-200 dark:border-dark-border">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">电源</span>
        <Switch checked={isPowerOn} onChange={onPowerToggle} />
      </div>

      {isPowerOn && brightness !== undefined && onBrightnessChange && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">亮度</span>
            <span className="text-sm text-gray-500 dark:text-gray-400">{brightness}%</span>
          </div>
          <Slider
            value={brightness}
            onChange={onBrightnessChange}
            min={0}
            max={100}
            step={1}
          />
        </div>
      )}

      {isPowerOn && temperature !== undefined && onTemperatureChange && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">温度</span>
            <span className="text-sm text-gray-500 dark:text-gray-400">{temperature}°C</span>
          </div>
          <Slider
            value={temperature}
            onChange={onTemperatureChange}
            min={16}
            max={32}
            step={1}
          />
        </div>
      )}
    </div>
  );
}

export default DeviceControls;
