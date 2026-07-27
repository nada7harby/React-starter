import { Settings } from 'lucide-react';
import { Tooltip } from './Tooltip';
import { IconButton } from '@/components/ui/IconButton';

export default {
  title: 'UI/Tooltip',
};

export const Default = {
  render: () => (
    <Tooltip content="Settings">
      <IconButton icon={Settings} label="Settings" />
    </Tooltip>
  ),
};

export const Placements = {
  render: () => (
    <div style={{ display: 'flex', gap: 48, padding: 48 }}>
      {['top', 'bottom', 'start', 'end'].map((placement) => (
        <Tooltip key={placement} content={placement} placement={placement}>
          <IconButton icon={Settings} label={placement} />
        </Tooltip>
      ))}
    </div>
  ),
};
