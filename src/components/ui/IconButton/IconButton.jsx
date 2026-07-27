import { forwardRef } from 'react';
import { cn } from '@/utils/cn';
import { Spinner } from '@/components/ui/Spinner';
import './IconButton.css';

export const IconButton = forwardRef(function IconButton(
  { icon: Icon, label, variant = 'ghost', size = 'md', loading = false, disabled, className, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      className={cn('icon-btn', `icon-btn--${variant}`, `icon-btn--${size}`, className)}
      disabled={disabled || loading}
      aria-label={label}
      aria-busy={loading || undefined}
      title={label}
      {...props}
    >
      {loading ? <Spinner size={16} /> : Icon && <Icon size={18} aria-hidden="true" />}
    </button>
  );
});
