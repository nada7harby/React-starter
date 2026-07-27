import { useThemeStore } from '@/stores/themeStore';

export function useTheme() {
  const mode = useThemeStore((s) => s.mode);
  const resolvedTheme = useThemeStore((s) => s.resolvedTheme);
  const setMode = useThemeStore((s) => s.setMode);
  const toggle = useThemeStore((s) => s.toggle);
  return { mode, resolvedTheme, setMode, toggle, isDark: resolvedTheme === 'dark' };
}
