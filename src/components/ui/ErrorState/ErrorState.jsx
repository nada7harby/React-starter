import { AlertOctagon } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils/cn';
import '@/components/ui/EmptyState/EmptyState.css';

export function ErrorState({ title = 'Something went wrong', description, onRetry, retryLabel = 'Retry', className }) {
  return (
    <div className={cn('state-block', className)}>
      <AlertOctagon size={40} className="state-block-icon" style={{ color: 'var(--danger)' }} aria-hidden="true" />
      <p className="state-block-title">{title}</p>
      {description && <p className="state-block-description">{description}</p>}
      {onRetry && (
        <div className="state-block-action">
          <Button variant="outline" onClick={onRetry}>
            {retryLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
