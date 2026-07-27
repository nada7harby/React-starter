import { forwardRef, useId } from 'react';
import { cn } from '@/utils/cn';
import './Switch.css';

export const Switch = forwardRef(function Switch({ label, className, id, ...props }, ref) {
  const generatedId = useId();
  const switchId = id ?? generatedId;

  return (
    <label htmlFor={switchId} className={cn('switch', className)}>
      <input ref={ref} id={switchId} type="checkbox" role="switch" className="switch-input" {...props} />
      <span className="switch-track">
        <span className="switch-thumb" />
      </span>
      {label && <span className="switch-label">{label}</span>}
    </label>
  );
});
