import { Drawer } from '@/components/feedback/Drawer';
import { NavItem } from '@/components/navigation/NavItem';
import { NavGroup } from '@/components/navigation/NavGroup';
import { dashboardNavigation } from '@/config/navigation.config';
import { appConfig } from '@/config/app.config';

export function MobileSidebar({ open, onClose }) {
  return (
    <Drawer open={open} onClose={onClose} side="start" size="sm" title={appConfig.name}>
      <nav aria-label="Main" style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {dashboardNavigation.map((item) =>
          item.children ? (
            <NavGroup key={item.key} item={item} onNavigate={onClose} />
          ) : (
            <NavItem key={item.key} item={item} onClick={onClose} />
          ),
        )}
      </nav>
    </Drawer>
  );
}
