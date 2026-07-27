import { EmptyState } from '@/components/ui/EmptyState';
import { NoResults } from '@/components/ui/NoResults';
import { ErrorState } from '@/components/ui/ErrorState';
import { useTranslation } from 'react-i18next';

export function TableEmptyStateRow({ colSpan }) {
  const { t } = useTranslation();
  return (
    <tr>
      <td colSpan={colSpan}>
        <EmptyState title={t('table.empty')} />
      </td>
    </tr>
  );
}

export function TableNoResultsRow({ colSpan }) {
  const { t } = useTranslation();
  return (
    <tr>
      <td colSpan={colSpan}>
        <NoResults title={t('table.noResults')} />
      </td>
    </tr>
  );
}

export function TableErrorStateRow({ colSpan, onRetry }) {
  const { t } = useTranslation();
  return (
    <tr>
      <td colSpan={colSpan}>
        <ErrorState title={t('table.error')} onRetry={onRetry} retryLabel={t('actions.retry')} />
      </td>
    </tr>
  );
}
