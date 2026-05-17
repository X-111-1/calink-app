interface MetricItem {
  label: string;
  value: number;
  unit: string;
  min?: number;
  max?: number;
}

interface DeviceMetricsProps {
  metrics: MetricItem[];
}

export function DeviceMetrics({ metrics }: DeviceMetricsProps) {
  if (metrics.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500 dark:text-gray-400">
        <p className="text-sm">暂无指标数据</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {metrics.map((metric, index) => (
        <div key={index} className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">{metric.label}</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-semibold text-gray-900 dark:text-dark-text">
              {metric.value}
              <span className="text-sm font-normal text-gray-500 dark:text-gray-400 ml-1">
                {metric.unit}
              </span>
            </p>
            {metric.min !== undefined && metric.max !== undefined && (
              <div className="w-24 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full mt-1 overflow-hidden">
                <div
                  className="h-full bg-primary-500 rounded-full transition-all duration-500"
                  style={{
                    width: `${((metric.value - metric.min) / (metric.max - metric.min)) * 100}%`,
                  }}
                ></div>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default DeviceMetrics;
