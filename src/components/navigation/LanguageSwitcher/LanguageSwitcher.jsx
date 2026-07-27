import { Languages } from 'lucide-react';
import { Dropdown } from '@/components/ui/Dropdown';
import { Button } from '@/components/ui/Button';
import { useDirection } from '@/hooks/useDirection';
import { appConfig } from '@/config/app.config';
import { useTranslation } from 'react-i18next';

export function LanguageSwitcher() {
  const { locale, setLocale } = useDirection();
  const { t } = useTranslation();

  const items = appConfig.supportedLocales.map((code) => ({
    key: code,
    label: t(`language.${code}`),
    onSelect: () => setLocale(code),
  }));

  return (
    <Dropdown
      placement="bottom-end"
      items={items}
      trigger={(props) => (
        <Button variant="ghost" size="sm" startIcon={<Languages size={16} />} {...props}>
          {locale.toUpperCase()}
        </Button>
      )}
    />
  );
}
