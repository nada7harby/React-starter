import { useMemo } from 'react';
import { flexRender } from '@tanstack/react-table';
import { ArrowUp, ArrowDown, ChevronsUpDown } from 'lucide-react';
import { useDataTable } from '@/core/table/useDataTable';
import { useIsMobile } from '@/hooks/useBreakpoint';
import { Checkbox } from '@/components/ui/Checkbox';
import { TableSearch } from './subcomponents/TableSearch';
import { ColumnVisibility } from './subcomponents/ColumnVisibility';
import { BulkActions } from './subcomponents/BulkActions';
import { TableSkeleton } from './subcomponents/TableSkeleton';
import { TableEmptyStateRow, TableNoResultsRow, TableErrorStateRow } from './subcomponents/TableStates';
import { EmptyState } from '@/components/ui/EmptyState';
import { NoResults } from '@/components/ui/NoResults';
import { ErrorState } from '@/components/ui/ErrorState';
import { useTranslation } from 'react-i18next';
import { TablePagination } from './subcomponents/TablePagination';
import { MobileTableCard } from './subcomponents/MobileTableCard';
import { cn } from '@/utils/cn';
import './DataTable.css';

const SELECT_COLUMN = {
  id: 'select',
  header: ({ table }) => (
    <Checkbox
      checked={table.getIsAllRowsSelected()}
      indeterminate={table.getIsSomeRowsSelected()}
      onChange={table.getToggleAllRowsSelectedHandler()}
      label=""
    />
  ),
  cell: ({ row }) => <Checkbox checked={row.getIsSelected()} onChange={row.getToggleSelectedHandler()} label="" />,
  enableSorting: false,
  enableHiding: false,
};

export function DataTable({
  columns,
  data,
  loading = false,
  error = null,
  onRetry,
  enableSearch = true,
  enableColumnVisibility = true,
  enableRowSelection = false,
  bulkActions,
  rowActions,
  mobileView = 'scroll',
  manualPagination = false,
  manualSorting = false,
  pageCount,
  pagination,
  onPaginationChange,
  globalFilter,
  onGlobalFilterChange,
  sorting,
  onSortingChange,
  stickyHeader = true,
  className,
}) {
  const isMobile = useIsMobile();

  const finalColumns = useMemo(() => {
    const cols = enableRowSelection ? [SELECT_COLUMN, ...columns] : [...columns];
    if (rowActions) {
      cols.push({
        id: 'actions',
        header: '',
        cell: ({ row }) => rowActions(row.original),
        enableSorting: false,
        enableHiding: false,
      });
    }
    return cols;
  }, [columns, enableRowSelection, rowActions]);

  const table = useDataTable({
    columns: finalColumns,
    data,
    manualPagination,
    manualSorting,
    pageCount,
    pagination,
    onPaginationChange,
    globalFilter,
    onGlobalFilterChange,
    sorting,
    onSortingChange,
    enableRowSelection,
  });

  const rows = table.getRowModel().rows;
  const selectedCount = table.getSelectedRowModel().rows.length;
  const columnCount = finalColumns.length;
  const showCards = mobileView === 'cards' && isMobile;

  return (
    <div className={cn('data-table', className)}>
      {(enableSearch || enableColumnVisibility) && (
        <div className="data-table-toolbar">
          {enableSearch && (
            <div className="data-table-toolbar-search">
              <TableSearch
                value={table.getState().globalFilter ?? ''}
                onChange={(value) => table.setGlobalFilter(value)}
              />
            </div>
          )}
          {enableColumnVisibility && <ColumnVisibility table={table} />}
        </div>
      )}

      {enableRowSelection && <BulkActions count={selectedCount} actions={bulkActions} />}

      {showCards ? (
        <div className="data-table-cards">
          {loading &&
            Array.from({ length: 4 }).map((_, i) => <div key={i} className="mobile-table-card-skeleton" />)}
          {!loading && error && <TableErrorStateRowFallback onRetry={onRetry} />}
          {!loading && !error && rows.length === 0 && <NoDataFallback hasFilter={Boolean(table.getState().globalFilter)} />}
          {!loading &&
            !error &&
            rows.map((row) => (
              <MobileTableCard
                key={row.id}
                row={row}
                enableRowSelection={enableRowSelection}
                rowActionsCell={rowActions ? rowActions(row.original) : null}
              />
            ))}
        </div>
      ) : (
        <div className="data-table-scroll custom-scrollbar">
          <table className="data-table-element">
            <thead className={cn('data-table-head', stickyHeader && 'data-table-head--sticky')}>
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th key={header.id} className="data-table-th">
                      {header.isPlaceholder ? null : (
                        <button
                          type="button"
                          className={cn('data-table-th-button', !header.column.getCanSort() && 'data-table-th-button--static')}
                          onClick={header.column.getToggleSortingHandler()}
                          disabled={!header.column.getCanSort()}
                        >
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          {header.column.getCanSort() && (
                            <span className="data-table-sort-icon">
                              {{
                                asc: <ArrowUp size={14} />,
                                desc: <ArrowDown size={14} />,
                              }[header.column.getIsSorted()] ?? <ChevronsUpDown size={14} />}
                            </span>
                          )}
                        </button>
                      )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {loading && <TableSkeleton columnCount={columnCount} />}
              {!loading && error && <TableErrorStateRow colSpan={columnCount} onRetry={onRetry} />}
              {!loading && !error && rows.length === 0 && table.getState().globalFilter && (
                <TableNoResultsRow colSpan={columnCount} />
              )}
              {!loading && !error && rows.length === 0 && !table.getState().globalFilter && (
                <TableEmptyStateRow colSpan={columnCount} />
              )}
              {!loading &&
                !error &&
                rows.map((row) => (
                  <tr key={row.id} className="data-table-row">
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="data-table-cell">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      )}

      {!error && <TablePagination table={table} />}
    </div>
  );
}

function TableErrorStateRowFallback({ onRetry }) {
  const { t } = useTranslation();
  return <ErrorState title={t('table.error')} onRetry={onRetry} retryLabel={t('actions.retry')} />;
}

function NoDataFallback({ hasFilter }) {
  const { t } = useTranslation();
  return hasFilter ? <NoResults title={t('table.noResults')} /> : <EmptyState title={t('table.empty')} />;
}
