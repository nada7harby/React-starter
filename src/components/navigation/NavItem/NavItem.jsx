import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { cn } from '@/utils/cn';
import './NavItem.css';

export function NavItem({ item, collapsed = false, onClick }) {
  const { t } = useTranslation();
  const Icon = item.icon;

  return (
    <NavLink
      to={item.path}
      onClick={onClick}
      className={({ isActive }) => cn('nav-item', isActive && 'nav-item--active', collapsed && 'nav-item--collapsed')}
      title={collapsed ? t(item.label) : undefined}
    >
      {Icon && <Icon size={18} className="nav-item-icon" aria-hidden="true" />}
      {!collapsed && <span className="nav-item-label">{t(item.label)}</span>}
    </NavLink>
  );
}
