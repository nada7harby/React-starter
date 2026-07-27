import { useTranslation } from 'react-i18next';
import './BulkActions.css';

export function BulkActions({ count, actions }) {
  const { t } = useTranslation();
  if (count === 0) return null;

  return (
    <div className="bulk-actions">
      <span className="bulk-actions-count">
        {count} {t('table.selected')}
      </span>
      <div className="bulk-actions-buttons">{actions}</div>
    </div>
  );
}
