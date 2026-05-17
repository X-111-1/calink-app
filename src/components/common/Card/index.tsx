import { CardProps } from './Card.props';

const elevationClasses = {
  0: 'shadow-none',
  1: 'shadow-sm',
  2: 'shadow-md',
  3: 'shadow-lg',
};

export function Card({
  children,
  title,
  subtitle,
  elevation = 1,
  onClick,
  className = '',
  headerAction,
}: CardProps) {
  return (
    <div
      onClick={onClick}
      className={`
        bg-white dark:bg-dark-card
        rounded-xl border border-gray-200 dark:border-dark-border
        transition-all duration-200
        ${onClick ? 'cursor-pointer hover:shadow-lg' : ''}
        ${elevationClasses[elevation]}
        ${className}
      `}
    >
      {(title || subtitle || headerAction) && (
        <div className="px-5 py-4 border-b border-gray-200 dark:border-dark-border">
          <div className="flex items-center justify-between">
            <div>
              {title && (
                <h3 className="text-lg font-semibold text-gray-900 dark:text-dark-text">
                  {title}
                </h3>
              )}
              {subtitle && (
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                  {subtitle}
                </p>
              )}
            </div>
            {headerAction && headerAction}
          </div>
        </div>
      )}
      <div className="p-5">{children}</div>
    </div>
  );
}

export default Card;
