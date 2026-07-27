import { Loader2 } from 'lucide-react';
import { cn } from '@/utils/cn';
import './Spinner.css';

export function Spinner({ size = 18, className, label = 'Loading' }) {
  return (
    <span className={cn('spinner', className)} role="status" aria-label={label}>
      <Loader2 size={size} className="spinner-icon" aria-hidden="true" />
      <span className="sr-only">{label}</span>
    </span>
  );
}
