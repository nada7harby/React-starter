import { cn } from '@/utils/cn';
import './ResponsiveGrid.css';

const GAPS = { sm: 'var(--space-3)', md: 'var(--space-4)', lg: 'var(--space-6)', xl: 'var(--space-8)' };

export function ResponsiveGrid({
  columns = { mobile: 1, tablet: 2, desktop: 3, wide: 4 },
  gap = 'md',
  className,
  style,
  children,
  ...props
}) {
  const cssVars = {
    '--grid-cols-mobile': columns.mobile ?? 1,
    '--grid-cols-tablet': columns.tablet ?? columns.mobile ?? 2,
    '--grid-cols-desktop': columns.desktop ?? columns.tablet ?? 3,
    '--grid-cols-wide': columns.wide ?? columns.desktop ?? 4,
    '--grid-gap': GAPS[gap] ?? gap,
    ...style,
  };

  return (
    <div className={cn('responsive-grid', className)} style={cssVars} {...props}>
      {children}
    </div>
  );
}
