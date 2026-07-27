import { getStatus } from '@/config/status.config';
import { useDirection } from '@/hooks/useDirection';
import { cn } from '@/utils/cn';
import './StatusDot.css';

export function StatusDot({ status, withLabel = false, className }) {
  const { locale } = useDirection();
  const config = getStatus(status);
  const label = config.label[locale] ?? config.label.en;

  return (
    <span className={cn('status-dot-wrapper', className)}>
      <span className={cn('status-dot', `status-dot--${config.variant}`)} aria-hidden="true" />
      <span className={withLabel ? undefined : 'sr-only'}>{label}</span>
    </span>
  );
}
