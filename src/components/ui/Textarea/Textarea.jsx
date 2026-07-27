import { forwardRef, useId } from 'react';
import { cn } from '@/utils/cn';
import '@/components/ui/Input/Input.css';
import './Textarea.css';

export const Textarea = forwardRef(function Textarea(
  { label, error, helperText, rows = 4, className, id, required, ...props },
  ref,
) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;
  const helperId = `${textareaId}-helper`;

  return (
    <div className="field">
      {label && (
        <label htmlFor={textareaId} className="field-label">
          {label}
          {required && (
            <span className="field-required" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      <textarea
        ref={ref}
        id={textareaId}
        rows={rows}
        className={cn('textarea', error && 'textarea--error', className)}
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
