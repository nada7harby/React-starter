import { cn } from '@/utils/cn';
import './Skeleton.css';

export function Skeleton({ variant = 'block', width, height, className, style, ...props }) {
  return (
    <span
      className={cn('skeleton', `skeleton--${variant}`, className)}
      style={{ width, height, ...style }}
      aria-hidden="true"
      {...props}
    />
  );
}
