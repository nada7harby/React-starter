import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AppIcon } from '@/components/common/AppIcon';
import { cn } from '@/utils/cn';
import './Pagination.css';

function getPageList(current, total) {
  const pages = [];
  const window = 1;
  for (let i = 1; i <= total; i += 1) {
    if (i === 1 || i === total || (i >= current - window && i <= current + window)) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== '...') {
      pages.push('...');
    }
  }
  return pages;
}

export function Pagination({ page, pageCount, onPageChange, className }) {
  if (pageCount <= 1) return null;
  const pages = getPageList(page, pageCount);

  return (
    <nav className={cn('pagination', className)} aria-label="Pagination">
      <button
        type="button"
        className="pagination-nav"
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
        aria-label="Previous page"
      >
        <AppIcon icon={ChevronLeft} autoFlip size={16} />
      </button>

      {pages.map((p, idx) =>
        p === '...' ? (
          <span key={`ellipsis-${idx}`} className="pagination-ellipsis">
            …
          </span>
        ) : (
          <button
            key={p}
            type="button"
            className={cn('pagination-item', p === page && 'pagination-item--active')}
            aria-current={p === page ? 'page' : undefined}
            onClick={() => onPageChange(p)}
          >
            {p}
          </button>
        ),
      )}

      <button
        type="button"
        className="pagination-nav"
        onClick={() => onPageChange(page + 1)}
        disabled={page >= pageCount}
        aria-label="Next page"
      >
        <AppIcon icon={ChevronRight} autoFlip size={16} />
      </button>
    </nav>
  );
}
