import { flexRender } from '@tanstack/react-table';
import { Checkbox } from '@/components/ui/Checkbox';
import './MobileTableCard.css';

export function MobileTableCard({ row, enableRowSelection, rowActionsCell }) {
  const cells = row.getVisibleCells().filter((cell) => cell.column.id !== 'select' && cell.column.id !== 'actions');

  return (
    <div className="mobile-table-card">
      <div className="mobile-table-card-header">
        {enableRowSelection && (
          <Checkbox checked={row.getIsSelected()} onChange={row.getToggleSelectedHandler()} label="" />
        )}
        {rowActionsCell && <div className="mobile-table-card-actions">{rowActionsCell}</div>}
      </div>
      <dl className="mobile-table-card-fields">
        {cells.map((cell) => {
          const mobileLabel = cell.column.columnDef.mobileLabel ?? cell.column.columnDef.header;
          return (
            <div key={cell.id} className="mobile-table-card-field">
              <dt>{typeof mobileLabel === 'string' ? mobileLabel : cell.column.id}</dt>
              <dd>{flexRender(cell.column.columnDef.cell, cell.getContext())}</dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
