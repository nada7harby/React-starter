import { Menu } from 'lucide-react';
import { LanguageSwitcher } from '@/components/navigation/LanguageSwitcher';
import { ThemeSwitcher } from '@/components/navigation/ThemeSwitcher';
import { UserMenu } from '@/components/navigation/UserMenu';
import { IconButton } from '@/components/ui/IconButton';
import { Show } from '@/components/common/Show';
import { cn } from '@/utils/cn';
import './Header.css';

/* variant: default | sticky | transparent | dashboard | minimal | centered */
export function Header({ variant = 'default', onMenuClick, showUserMenu = false, brand, actions }) {
  return (
    <header className={cn('app-header', `app-header--${variant}`)}>
      <div className="app-header-start">
        <Show below="lg">
          <IconButton icon={Menu} label="Open menu" onClick={onMenuClick} />
        </Show>
        {brand}
      </div>

      {variant === 'centered' && <div className="app-header-center">{actions}</div>}

      <div className="app-header-end">
        {variant !== 'centered' && actions}
        <LanguageSwitcher />
        <ThemeSwitcher />
        {showUserMenu && <UserMenu />}
      </div>
    </header>
  );
}
