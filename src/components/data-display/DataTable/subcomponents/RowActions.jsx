import { MoreVertical } from 'lucide-react';
import { Dropdown } from '@/components/ui/Dropdown';
import { IconButton } from '@/components/ui/IconButton';

/* items: [{ key, label, icon, onSelect, danger }] */
export function RowActions({ items }) {
  return (
    <Dropdown
      placement="bottom-end"
      items={items}
      trigger={(props) => <IconButton icon={MoreVertical} label="Row actions" size="sm" {...props} />}
    />
  );
}
