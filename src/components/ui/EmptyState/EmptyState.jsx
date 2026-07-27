import { Inbox } from 'lucide-react';
import { cn } from '@/utils/cn';
import './EmptyState.css';

export function EmptyState({ icon: Icon = Inbox, title, description, action, className }) {
  return (
    <div className={cn('state-block', className)}>
      <Icon size={40} className="state-block-icon" aria-hidden="true" />
      {title && <p className="state-block-title">{title}</p>}
      {description && <p className="state-block-description">{description}</p>}
      {action && <div className="state-block-action">{action}</div>}
    </div>
  );
}
