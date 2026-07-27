import { Sun, Moon, Monitor } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { THEMES } from '@/config/theme.config';
import { useTranslation } from 'react-i18next';
import { cn } from '@/utils/cn';
import './ThemeSwitcher.css';

const OPTIONS = [
  { mode: THEMES.LIGHT, icon: Sun, labelKey: 'theme.light' },
  { mode: THEMES.DARK, icon: Moon, labelKey: 'theme.dark' },
  { mode: THEMES.SYSTEM, icon: Monitor, labelKey: 'theme.system' },
];

export function ThemeSwitcher({ className }) {
  const { mode, setMode } = useTheme();
  const { t } = useTranslation();

  return (
    <div className={cn('theme-switcher', className)} role="radiogroup" aria-label={t('theme.system')}>
      {OPTIONS.map(({ mode: optionMode, icon: Icon, labelKey }) => (
        <button
          key={optionMode}
          type="button"
          role="radio"
          aria-checked={mode === optionMode}
          className={cn('theme-switcher-option', mode === optionMode && 'theme-switcher-option--active')}
          onClick={() => setMode(optionMode)}
          title={t(labelKey)}
        >
          <Icon size={16} aria-hidden="true" />
          <span className="sr-only">{t(labelKey)}</span>
        </button>
      ))}
    </div>
  );
}
