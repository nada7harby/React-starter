import { cn } from '@/utils/cn';
import './blocks.css';

export function Section({ as: Component = 'section', spacing = 'md', className, children, ...props }) {
  return (
    <Component className={cn('section', `section--spacing-${spacing}`, className)} {...props}>
      {children}
    </Component>
  );
}

export function SectionHeader({ title, description, actions, className }) {
  return (
    <div className={cn('section-header', className)}>
      <div>
        <h2 className="section-header-title">{title}</h2>
        {description && <p className="section-header-description">{description}</p>}
      </div>
      {actions && <div className="section-header-actions">{actions}</div>}
    </div>
  );
}
