import { cloneElement, useId } from 'react';
import { cn } from '@/utils/cn';
import './Tooltip.css';

/* Wrap a single focusable/hoverable element:
   <Tooltip content="Save"><IconButton icon={Save} label="Save" /></Tooltip> */
export function Tooltip({ content, placement = 'top', children, className }) {
  const id = useId();

  return (
    <span className={cn('tooltip-wrapper', className)}>
      {cloneElement(children, { 'aria-describedby': id })}
      <span role="tooltip" id={id} className={cn('tooltip-bubble', `tooltip-bubble--${placement}`)}>
        {content}
      </span>
    </span>
  );
}
