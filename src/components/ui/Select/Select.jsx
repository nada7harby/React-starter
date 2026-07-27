import { forwardRef, useId } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/utils/cn';
import '@/components/ui/Input/Input.css';
import './Select.css';

export const Select = forwardRef(function Select(
  { label, error, helperText, size = 'md', options = [], placeholder, className, id, required, ...props },
  ref,
) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const helperId = `${selectId}-helper`;

  return (
    <div className="field">
      {label && (
        <label htmlFor={selectId} className="field-label">
          {label}
          {required && (
            <span className="field-required" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      <div className="select-wrapper">
        <select
          ref={ref}
          id={selectId}
          className={cn('select', `input--${size}`, error && 'select--error', className)}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error || helperText ? helperId : undefined}
          required={required}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown size={16} className="select-chevron" aria-hidden="true" />
      </div>
      {(error || helperText) && (
        <p id={helperId} className={cn('field-helper', error && 'field-helper--error')}>
          {error || helperText}
        </p>
      )}
    </div>
  );
});
