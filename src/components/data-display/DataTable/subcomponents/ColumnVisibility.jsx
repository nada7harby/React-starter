import { SlidersHorizontal } from 'lucide-react';
import { Popover } from '@/components/ui/Popover';
import { Checkbox } from '@/components/ui/Checkbox';
import { Button } from '@/components/ui/Button';
import { useTranslation } from 'react-i18next';

export function ColumnVisibility({ table }) {
  const { t } = useTranslation();

  return (
    <Popover
      placement="bottom-end"
      trigger={(props) => (
        <Button variant="outline" size="sm" startIcon={<SlidersHorizontal size={14} />} {...props}>
          {t('table.columns')}
        </Button>
      )}
      content={() => (
        <div style={{ padding: 'var(--space-3)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
          {table
            .getAllLeafColumns()
            .filter((col) => col.getCanHide())
            .map((col) => (
              <Checkbox
                key={col.id}
                checked={col.getIsVisible()}
                onChange={col.getToggleVisibilityHandler()}
                label={typeof col.columnDef.header === 'string' ? col.columnDef.header : col.id}
              />
            ))}
        </div>
      )}
    />
  );
}
