import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { AppIcon } from '@/components/common/AppIcon';
import { useTranslation } from 'react-i18next';
import './Breadcrumb.css';

/* Generates breadcrumb trail from the current path segments.
   Pass `items` to override with explicit labels when needed. */
export function Breadcrumb({ items }) {
  const location = useLocation();
  const { t } = useTranslation();

  const trail =
    items ??
    location.pathname
      .split('/')
      .filter(Boolean)
      .map((segment, index, segments) => ({
        label: segment.replace(/-/g, ' '),
        path: `/${segments.slice(0, index + 1).join('/')}`,
      }));

  return (
    <nav aria-label="Breadcrumb" className="breadcrumb">
      <Link to="/" className="breadcrumb-item">
        <Home size={14} aria-hidden="true" />
        <span className="sr-only">{t('nav.home')}</span>
      </Link>
      {trail.map((crumb, index) => (
        <span key={crumb.path} className="breadcrumb-segment">
          <AppIcon icon={ChevronRight} autoFlip size={14} className="breadcrumb-separator" />
          {index === trail.length - 1 ? (
            <span className="breadcrumb-current" aria-current="page">
              {crumb.label}
            </span>
          ) : (
            <Link to={crumb.path} className="breadcrumb-item">
              {crumb.label}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
