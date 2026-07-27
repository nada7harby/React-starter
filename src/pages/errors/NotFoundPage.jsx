import { Compass } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import './ErrorPage.css';

export default function NotFoundPage() {
  const { t } = useTranslation();
  return (
    <div className="error-page">
      <Compass size={56} className="error-page-icon" aria-hidden="true" />
      <h1 className="error-page-code">404</h1>
      <p className="error-page-title">{t('errors.404.title')}</p>
      <p className="error-page-description">{t('errors.404.description')}</p>
      <Button as={Link} to="/">
        {t('errors.backHome')}
      </Button>
    </div>
  );
}
