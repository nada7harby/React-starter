import {
  Home,
  LayoutDashboard,
  Table2,
  Languages,
  PanelsTopLeft,
  Layers,
  BadgeCheck,
  MonitorSmartphone,
} from 'lucide-react';

/* Single source of truth for navigation. The same entries drive the sidebar,
   mobile nav, active-route detection, breadcrumb generation, and page titles. */
export const publicNavigation = [{ key: 'home', path: '/', icon: Home, label: 'nav.home' }];

export const dashboardNavigation = [
  {
    key: 'dashboard',
    path: '/dashboard',
    icon: LayoutDashboard,
    label: 'nav.dashboard',
  },
  {
    key: 'examples',
    label: 'nav.examples',
    icon: Layers,
    children: [
      { key: 'components', path: '/examples/components', icon: PanelsTopLeft, label: 'nav.components' },
      { key: 'table', path: '/examples/table', icon: Table2, label: 'nav.table' },
      { key: 'rtl-ltr', path: '/examples/rtl-ltr', icon: Languages, label: 'nav.rtlLtr' },
      { key: 'overlays', path: '/examples/overlays', icon: MonitorSmartphone, label: 'nav.overlays' },
      { key: 'status', path: '/examples/status', icon: BadgeCheck, label: 'nav.status' },
      { key: 'responsive', path: '/examples/responsive', icon: PanelsTopLeft, label: 'nav.responsive' },
    ],
  },
];

export function findNavItemByPath(items, path) {
  for (const item of items) {
    if (item.path === path) return item;
    if (item.children) {
      const match = findNavItemByPath(item.children, path);
      if (match) return match;
    }
  }
  return null;
}
