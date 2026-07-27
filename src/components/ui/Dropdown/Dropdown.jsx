import { Popover } from '@/components/ui/Popover';
import { cn } from '@/utils/cn';
import './Dropdown.css';

/* items: [{ key, label, icon: Icon, onSelect, danger }] */
export function Dropdown({ trigger, items, placement = 'bottom-start', className }) {
  return (
    <Popover
      placement={placement}
      className={className}
      trigger={trigger}
      content={({ close }) => (
        <div role="menu" className="dropdown-menu">
          {items.map((item) =>
            item.divider ? (
              <div key={item.key} className="dropdown-divider" role="separator" />
            ) : (
              <button
                key={item.key}
                type="button"
                role="menuitem"
                className={cn('dropdown-item', item.danger && 'dropdown-item--danger')}
                onClick={() => {
                  item.onSelect?.();
                  close();
                }}
              >
                {item.icon && <item.icon size={16} aria-hidden="true" />}
                {item.label}
              </button>
            ),
          )}
        </div>
      )}
    />
  );
}
