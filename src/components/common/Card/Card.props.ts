export interface CardProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  elevation?: 0 | 1 | 2 | 3;
  onClick?: () => void;
  className?: string;
  headerAction?: React.ReactNode;
}
