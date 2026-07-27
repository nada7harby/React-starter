import { useEffect, useId, useRef } from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/utils/cn';
import './Checkbox.css';

export function Checkbox({ label, className, id, indeterminate = false, ...props }) {
  const generatedId = useId();
  const checkboxId = id ?? generatedId;
  const inputRef = useRef(null);

  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <label htmlFor={checkboxId} className={cn('checkbox', className)}>
      <input ref={inputRef} id={checkboxId} type="checkbox" className="checkbox-input" {...props} />
      <span className="checkbox-box">
        <Check size={12} className="checkbox-icon" aria-hidden="true" />
      </span>
      {label && <span className="checkbox-label">{label}</span>}
    </label>
  );
}
