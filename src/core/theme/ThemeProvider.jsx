import { createContext, useContext, useEffect } from 'react';
import { useThemeStore } from '@/stores/themeStore';
import { THEMES } from '@/config/theme.config';

const ThemeContext = createContext(null);

/* Centralized Light/Dark/System theme management. Applies data-theme on
   <html> and keeps it synced with OS-level preference changes. */
export function ThemeProvider({ children }) {
  const mode = useThemeStore((s) => s.mode);
  const resolvedTheme = useThemeStore((s) => s.resolvedTheme);
  const setMode = useThemeStore((s) => s.setMode);
  const toggle = useThemeStore((s) => s.toggle);
  const syncWithSystem = useThemeStore((s) => s.syncWithSystem);

  useEffect(() => {
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => syncWithSystem();
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, [syncWithSystem]);

  const value = { mode, resolvedTheme, setMode, toggle, isDark: resolvedTheme === THEMES.DARK };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useThemeContext() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useThemeContext must be used within ThemeProvider');
  return ctx;
}
