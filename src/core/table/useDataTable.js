import { useMemo, useState } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
} from '@tanstack/react-table';

/* Thin wrapper around TanStack Table that wires up sorting, global search,
   pagination, and row selection with sensible client/server defaults.
   Table visuals stay fully custom in components/data-display/DataTable. */
export function useDataTable({
  columns,
  data,
  manualPagination = false,
  manualSorting = false,
  pageCount,
  pagination,
  onPaginationChange,
  globalFilter,
  onGlobalFilterChange,
  sorting: controlledSorting,
  onSortingChange,
  enableRowSelection = false,
}) {
  const [internalSorting, setInternalSorting] = useState([]);
  const [internalGlobalFilter, setInternalGlobalFilter] = useState('');
  const [internalPagination, setInternalPagination] = useState({ pageIndex: 0, pageSize: 10 });
  const [rowSelection, setRowSelection] = useState({});

  const sorting = controlledSorting ?? internalSorting;
  const setSorting = onSortingChange ?? setInternalSorting;
  const filter = globalFilter ?? internalGlobalFilter;
  const setFilter = onGlobalFilterChange ?? setInternalGlobalFilter;
  const paginationState = pagination ?? internalPagination;
  const setPagination = onPaginationChange ?? setInternalPagination;

  const table = useReactTable({
    data: useMemo(() => data ?? [], [data]),
    columns,
    state: {
      sorting,
      globalFilter: filter,
      pagination: paginationState,
      rowSelection,
    },
    manualPagination,
    manualSorting,
    pageCount: manualPagination ? pageCount : undefined,
    enableRowSelection,
    onSortingChange: setSorting,
    onGlobalFilterChange: setFilter,
    onPaginationChange: setPagination,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: manualSorting ? undefined : getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: manualPagination ? undefined : getPaginationRowModel(),
  });

  return table;
}
