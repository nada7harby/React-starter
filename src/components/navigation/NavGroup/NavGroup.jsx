import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { findNavItemByPath } from '@/config/navigation.config';
import { NavItem } from '@/components/navigation/NavItem';
import { cn } from '@/utils/cn';
import './NavGroup.css';

export function NavGroup({ item, collapsed = false, onNavigate }) {
  const { t } = useTranslation();
  const location = useLocation();
  const isChildActive = Boolean(findNavItemByPath(item.children, location.pathname));
  const [open, setOpen] = useState(isChildActive);
  const Icon = item.icon;

  if (collapsed) {
    return (
      <div className="nav-group nav-group--collapsed">
        {item.children.map((child) => (
          <NavItem key={child.key} item={child} collapsed onClick={onNavigate} />
        ))}
      </div>
    );
  }

  return (
    <div className="nav-group">
      <button
        type="button"
        className={cn('nav-group-trigger', isChildActive && 'nav-group-trigger--active')}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {Icon && <Icon size={18} className="nav-item-icon" aria-hidden="true" />}
        <span className="nav-item-label">{t(item.label)}</span>
        <ChevronDown size={14} className={cn('nav-group-chevron', open && 'nav-group-chevron--open')} />
      </button>
      {open && (
        <div className="nav-group-children">
          {item.children.map((child) => (
            <NavItem key={child.key} item={child} onClick={onNavigate} />
          ))}
        </div>
      )}
    </div>
  );
}
