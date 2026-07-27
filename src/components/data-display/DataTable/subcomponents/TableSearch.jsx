import { SearchInput } from '@/components/ui/SearchInput';
import { useTranslation } from 'react-i18next';

export function TableSearch({ value, onChange }) {
  const { t } = useTranslation();
  return (
    <SearchInput
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onClear={() => onChange('')}
      placeholder={t('table.search')}
    />
  );
}
