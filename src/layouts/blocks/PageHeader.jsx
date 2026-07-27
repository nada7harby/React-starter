import { cn } from '@/utils/cn';
import './blocks.css';

export function PageHeader({ title, description, actions, breadcrumb, className }) {
  return (
    <div className={cn('page-header', className)}>
      {breadcrumb && <div className="page-header-breadcrumb">{breadcrumb}</div>}
      <div className="page-header-row">
        <div>
          <h1 className="page-header-title">{title}</h1>
          {description && <p className="page-header-description">{description}</p>}
        </div>
        {actions && <div className="page-header-actions">{actions}</div>}
      </div>
    </div>
  );
}
