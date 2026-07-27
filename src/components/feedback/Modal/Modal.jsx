import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useScrollLock } from '@/hooks/useScrollLock';
import { cn } from '@/utils/cn';
import './Modal.css';

const SIZES = ['sm', 'md', 'lg', 'xl', 'full'];

export function Modal({
  open,
  onClose,
  title,
  description,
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
      className="modal-overlay"
      onMouseDown={handleOverlayClick}
      onKeyDown={handleKeyDown}
      role="presentation"
    >
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- stops backdrop close when clicking inside the panel */}
      <div
        ref={containerRef}
        className={cn('modal-panel', `modal-panel--${size}`)}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'modal-title' : undefined}
        aria-describedby={description ? 'modal-description' : undefined}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            {title && (
              <h2 id="modal-title" className="modal-title">
                {title}
              </h2>
            )}
            {description && (
              <p id="modal-description" className="modal-description">
                {description}
              </p>
            )}
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            disabled={preventClose}
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>
        <div className="modal-body custom-scrollbar">{children}</div>
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>,
    document.body,
  );
}

Modal.sizes = SIZES;
