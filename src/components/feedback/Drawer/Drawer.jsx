import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useScrollLock } from '@/hooks/useScrollLock';
import { cn } from '@/utils/cn';
import './Drawer.css';

const SIZES = ['sm', 'md', 'lg', 'xl', 'full'];

/* `side` is logical: "start" = leading edge (right in RTL, left in LTR),
   "end" = trailing edge (left in RTL, right in LTR). CSS handles the flip. */
export function Drawer({
  open,
  onClose,
  title,
  description,
  side = 'end',
  size = 'md',
  closeOnOverlayClick = true,
  closeOnEscape = true,
  preventClose = false,
  footer,
  children,
}) {
  const containerRef = useFocusTrap(open);
  useScrollLock(open);

  if (!open) return null;

  const handleKeyDown = (event) => {
    if (event.key === 'Escape' && closeOnEscape && !preventClose) onClose?.();
  };

  const handleOverlayClick = () => {
    if (closeOnOverlayClick && !preventClose) onClose?.();
  };

  return createPortal(
    <div
      className="drawer-overlay"
      onMouseDown={handleOverlayClick}
      onKeyDown={handleKeyDown}
      role="presentation"
    >
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- stops backdrop close when clicking inside the panel */}
      <div
        ref={containerRef}
        className={cn('drawer-panel', `drawer-panel--${side}`, `drawer-panel--${size}`)}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'drawer-title' : undefined}
        aria-describedby={description ? 'drawer-description' : undefined}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="drawer-header">
          <div>
            {title && (
              <h2 id="drawer-title" className="drawer-title">
                {title}
              </h2>
            )}
            {description && (
              <p id="drawer-description" className="drawer-description">
                {description}
              </p>
            )}
          </div>
          <button
            type="button"
            className="drawer-close"
            onClick={onClose}
            disabled={preventClose}
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>
        <div className="drawer-body custom-scrollbar">{children}</div>
        {footer && <div className="drawer-footer">{footer}</div>}
      </div>
    </div>,
    document.body,
  );
}

Drawer.sizes = SIZES;
