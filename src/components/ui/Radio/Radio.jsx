import { forwardRef, useId } from 'react';
import { cn } from '@/utils/cn';
import './Radio.css';

export const Radio = forwardRef(function Radio({ label, className, id, ...props }, ref) {
  const generatedId = useId();
  const radioId = id ?? generatedId;

  return (
    <label htmlFor={radioId} className={cn('radio', className)}>
      <input ref={ref} id={radioId} type="radio" className="radio-input" {...props} />
      <span className="radio-dot" />
      {label && <span className="radio-label">{label}</span>}
    </label>
  );
});
