import { Card } from '@/components/ui/Card';
import { getStatus } from '@/config/status.config';
import { useDirection } from '@/hooks/useDirection';
import { cn } from '@/utils/cn';
import './StatusCard.css';

export function StatusCard({ status, description, className }) {
  const { locale } = useDirection();
  const config = getStatus(status);
  const label = config.label[locale] ?? config.label.en;
  const Icon = config.icon;

  return (
    <Card padding="sm" className={cn('status-card', `status-card--${config.variant}`, className)}>
      <span className="status-card-icon">
        <Icon size={20} aria-hidden="true" />
      </span>
      <div>
        <p className="status-card-title">{label}</p>
        {description && <p className="status-card-description">{description}</p>}
      </div>
    </Card>
  );
}
