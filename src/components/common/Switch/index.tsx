import { SwitchProps } from './Switch.props';

const sizeClasses = {
  sm: 'w-10 h-5',
  md: 'w-12 h-6',
};

const thumbClasses = {
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
};

export function Switch({
  checked,
  onChange,
  label,
  disabled = false,
  size = 'md',
}: SwitchProps) {
  return (
    <label className="inline-flex items-center gap-3 cursor-pointer select-none">
      {label && (
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
        </span>
      )}
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => !disabled && onChange(!checked)}
        disabled={disabled}
        className={`
          relative rounded-full transition-colors duration-200
          ${sizeClasses[size]}
          ${checked ? 'bg-primary-500' : 'bg-gray-300 dark:bg-gray-600'}
          ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}
        `}
      >
        <span
          className={`
            absolute top-0.5 rounded-full bg-white shadow-md
            transform transition-transform duration-200
            ${thumbClasses[size]}
            ${checked ? 'translate-x-6' : 'translate-x-0.5'}
          `}
        />
      </button>
    </label>
  );
}

export default Switch;
