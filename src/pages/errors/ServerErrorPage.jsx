import { ServerCrash } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import './ErrorPage.css';

export default function ServerErrorPage() {
  const { t } = useTranslation();
  return (
    <div className="error-page">
      <ServerCrash size={56} className="error-page-icon" aria-hidden="true" />
      <h1 className="error-page-code">500</h1>
      <p className="error-page-title">{t('errors.500.title')}</p>
      <p className="error-page-description">{t('errors.500.description')}</p>
      <Button as={Link} to="/">
        {t('errors.backHome')}
      </Button>
    </div>
  );
}
