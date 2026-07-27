import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { AppIcon } from '@/components/common/AppIcon';
import { NavItem } from '@/components/navigation/NavItem';
import { NavGroup } from '@/components/navigation/NavGroup';
import { dashboardNavigation } from '@/config/navigation.config';
import { appConfig } from '@/config/app.config';
import { cn } from '@/utils/cn';
import './Sidebar.css';

export function Sidebar({ collapsed = false, onToggleCollapse }) {
  return (
    <aside className={cn('sidebar', collapsed && 'sidebar--collapsed')}>
      <div className="sidebar-brand">
        {!collapsed && <span className="sidebar-brand-name">{appConfig.name}</span>}
      </div>

      <nav className="sidebar-nav custom-scrollbar" aria-label="Main">
        {dashboardNavigation.map((item) =>
          item.children ? (
            <NavGroup key={item.key} item={item} collapsed={collapsed} />
          ) : (
            <NavItem key={item.key} item={item} collapsed={collapsed} />
          ),
        )}
      </nav>

      {onToggleCollapse && (
        <button type="button" className="sidebar-collapse-toggle" onClick={onToggleCollapse}>
          <AppIcon icon={collapsed ? PanelLeftOpen : PanelLeftClose} autoFlip size={18} />
          {!collapsed && <span>Collapse</span>}
        </button>
      )}
    </aside>
  );
}
