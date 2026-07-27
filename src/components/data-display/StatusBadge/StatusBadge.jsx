import { Badge } from '@/components/ui/Badge';
import { getStatus } from '@/config/status.config';
import { useDirection } from '@/hooks/useDirection';

export function StatusBadge({ status, size = 'md', iconOnly = false, className }) {
  const { locale } = useDirection();
  const config = getStatus(status);
  const label = config.label[locale] ?? config.label.en;

  return (
    <Badge variant={config.variant} size={size} icon={config.icon} className={className}>
      {!iconOnly && label}
    </Badge>
  );
}
