import { getStatus } from '@/config/status.config';
import { useDirection } from '@/hooks/useDirection';
import { cn } from '@/utils/cn';
import './StatusIcon.css';

export function StatusIcon({ status, size = 16, className }) {
  const { locale } = useDirection();
  const config = getStatus(status);
  const label = config.label[locale] ?? config.label.en;
  const Icon = config.icon;

  return (
    <span className={cn('status-icon', `status-icon--${config.variant}`, className)} title={label}>
      <Icon size={size} aria-hidden="true" />
      <span className="sr-only">{label}</span>
    </span>
  );
}
