import { cn } from '@/utils/cn';
import './Badge.css';

export function Badge({ variant = 'neutral', size = 'md', icon: Icon, className, children, ...props }) {
  return (
    <span className={cn('badge', `badge--${variant}`, `badge--${size}`, className)} {...props}>
      {Icon && <Icon size={12} aria-hidden="true" />}
      {children}
    </span>
  );
}
