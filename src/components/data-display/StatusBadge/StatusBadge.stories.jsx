import { StatusBadge } from './StatusBadge';
import { statusConfig } from '@/config/status.config';

export default {
  title: 'Data Display/StatusBadge',
  component: StatusBadge,
};

export const AllStatuses = {
  render: () => (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      {Object.keys(statusConfig).map((key) => (
        <StatusBadge key={key} status={key} />
      ))}
    </div>
  ),
};

export const IconOnly = {
  render: () => (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      {Object.keys(statusConfig).map((key) => (
        <StatusBadge key={key} status={key} iconOnly />
      ))}
    </div>
  ),
};
