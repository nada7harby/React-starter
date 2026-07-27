import { Pagination } from '@/components/ui/Pagination';
import { Select } from '@/components/ui/Select';
import { useTranslation } from 'react-i18next';
import './TablePagination.css';

export function TablePagination({ table }) {
  const { t } = useTranslation();
  const { pageIndex, pageSize } = table.getState().pagination;
  const pageCount = table.getPageCount();
  const totalRows = table.getFilteredRowModel().rows.length;

  return (
    <div className="table-pagination">
      <div className="table-pagination-size">
        <span>{t('table.rowsPerPage')}</span>
        <Select
          value={pageSize}
          onChange={(e) => table.setPageSize(Number(e.target.value))}
          options={[10, 20, 50, 100].map((n) => ({ value: n, label: String(n) }))}
        />
      </div>
      <span className="table-pagination-summary">
        {pageIndex * pageSize + 1}-{Math.min((pageIndex + 1) * pageSize, totalRows)} {t('table.of')} {totalRows}
      </span>
      <Pagination
        page={pageIndex + 1}
        pageCount={Math.max(pageCount, 1)}
        onPageChange={(page) => table.setPageIndex(page - 1)}
      />
    </div>
  );
}
