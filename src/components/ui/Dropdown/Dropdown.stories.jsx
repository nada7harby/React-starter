import { Pencil, Trash2, Copy } from 'lucide-react';
import { Dropdown } from './Dropdown';
import { Button } from '@/components/ui/Button';

export default {
  title: 'UI/Dropdown',
};

export const Default = {
  render: () => (
    <Dropdown
      trigger={(props) => (
        <Button variant="outline" {...props}>
          Actions
        </Button>
      )}
      items={[
        { key: 'edit', label: 'Edit', icon: Pencil, onSelect: () => {} },
        { key: 'duplicate', label: 'Duplicate', icon: Copy, onSelect: () => {} },
        { key: 'divider', divider: true },
        { key: 'delete', label: 'Delete', icon: Trash2, danger: true, onSelect: () => {} },
      ]}
    />
  ),
};
