import { cn } from '@/utils/cn';
import './Separator.css';

export function Separator({ orientation = 'horizontal', className, ...props }) {
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={cn('separator', `separator--${orientation}`, className)}
      {...props}
    />
  );
}
