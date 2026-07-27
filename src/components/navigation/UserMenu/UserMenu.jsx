import { User, Settings, LogOut } from 'lucide-react';
import { Dropdown } from '@/components/ui/Dropdown';
import { Avatar } from '@/components/ui/Avatar';
import { useTranslation } from 'react-i18next';

export function UserMenu({ user = { name: 'Guest User' }, onLogout }) {
  const { t } = useTranslation();

  const items = [
    { key: 'profile', label: t('nav.dashboard'), icon: User },
    { key: 'settings', label: t('actions.edit'), icon: Settings },
    { key: 'divider', divider: true },
    { key: 'logout', label: t('actions.logout'), icon: LogOut, danger: true, onSelect: onLogout },
  ];

  return (
    <Dropdown
      placement="bottom-end"
      items={items}
      trigger={(props) => (
        <button type="button" className="user-menu-trigger" aria-label={user.name} {...props}>
          <Avatar name={user.name} size="sm" />
        </button>
      )}
    />
  );
}
