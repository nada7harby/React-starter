import { forwardRef, useId } from 'react';
import { cn } from '@/utils/cn';
import './Input.css';

export const Input = forwardRef(function Input(
  { label, error, helperText, size = 'md', className, id, required, ...props },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helperId = `${inputId}-helper`;

  return (
    <div className="field">
      {label && (
        <label htmlFor={inputId} className="field-label">
          {label}
          {required && (
            <span className="field-required" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        className={cn('input', `input--${size}`, error && 'input--error', className)}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error || helperText ? helperId : undefined}
        required={required}
        {...props}
      />
      {(error || helperText) && (
        <p id={helperId} className={cn('field-helper', error && 'field-helper--error')}>
          {error || helperText}
        </p>
      )}
    </div>
  );
});
