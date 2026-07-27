import { useRef, useState } from 'react';
import { useClickOutside } from '@/hooks/useClickOutside';
import { cn } from '@/utils/cn';
import './Popover.css';

/* Generic click-triggered floating panel. `trigger` and `content` are
   render functions so Popover stays unopinionated about their markup. */
export function Popover({ trigger, content, placement = 'bottom-start', className }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useClickOutside(containerRef, () => setOpen(false), open);

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') setOpen(false);
  };

  return (
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions -- Escape-to-close container; trigger/content remain focusable interactive elements
    <div ref={containerRef} className={cn('popover-container', className)} onKeyDown={handleKeyDown}>
      {trigger({ onClick: () => setOpen((v) => !v), 'aria-expanded': open, 'aria-haspopup': 'true' })}
      {open && (
        <div className={cn('popover-panel', `popover-panel--${placement}`)} role="dialog">
          {content({ close: () => setOpen(false) })}
        </div>
      )}
    </div>
  );
}
