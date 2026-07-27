import { SearchX } from 'lucide-react';
import { cn } from '@/utils/cn';
import '@/components/ui/EmptyState/EmptyState.css';

export function NoResults({ title = 'No results found', description, action, className }) {
  return (
    <div className={cn('state-block', className)}>
      <SearchX size={40} className="state-block-icon" aria-hidden="true" />
      <p className="state-block-title">{title}</p>
      {description && <p className="state-block-description">{description}</p>}
      {action && <div className="state-block-action">{action}</div>}
    </div>
  );
}
