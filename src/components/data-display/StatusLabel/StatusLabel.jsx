import { getStatus } from '@/config/status.config';
import { useDirection } from '@/hooks/useDirection';
import { cn } from '@/utils/cn';

export function StatusLabel({ status, className }) {
  const { locale } = useDirection();
  const config = getStatus(status);
  const label = config.label[locale] ?? config.label.en;

  return <span className={cn('text-sm', className)}>{label}</span>;
}
