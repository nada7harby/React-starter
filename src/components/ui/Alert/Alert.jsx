import { CheckCircle2, AlertTriangle, XCircle, Info, X } from 'lucide-react';
import { cn } from '@/utils/cn';
import './Alert.css';

const ICONS = { success: CheckCircle2, warning: AlertTriangle, danger: XCircle, info: Info };

export function Alert({ variant = 'info', title, children, onDismiss, className }) {
  const Icon = ICONS[variant] ?? Info;

  return (
    <div className={cn('alert', `alert--${variant}`, className)} role="alert">
      <Icon size={18} className="alert-icon" aria-hidden="true" />
      <div className="alert-body">
        {title && <p className="alert-title">{title}</p>}
        {children && <div className="alert-description">{children}</div>}
      </div>
      {onDismiss && (
        <button type="button" className="alert-dismiss" onClick={onDismiss} aria-label="Dismiss">
          <X size={16} />
        </button>
      )}
    </div>
  );
}
