import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { THEME_STORAGE_KEY, THEMES, DEFAULT_THEME } from '@/config/theme.config';

function resolveTheme(mode) {
  if (mode === THEMES.SYSTEM) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? THEMES.DARK : THEMES.LIGHT;
  }
  return mode;
}

function applyTheme(resolved) {
  document.documentElement.setAttribute('data-theme', resolved);
}

export const useThemeStore = create(
  persist(
    (set, get) => ({
      mode: DEFAULT_THEME,
      resolvedTheme: THEMES.LIGHT,

      setMode: (mode) => {
        const resolvedTheme = resolveTheme(mode);
        applyTheme(resolvedTheme);
        set({ mode, resolvedTheme });
      },

      toggle: () => {
        const next = get().resolvedTheme === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK;
        get().setMode(next);
      },

      syncWithSystem: () => {
        if (get().mode !== THEMES.SYSTEM) return;
        const resolvedTheme = resolveTheme(THEMES.SYSTEM);
        applyTheme(resolvedTheme);
        set({ resolvedTheme });
      },
    }),
    {
      name: THEME_STORAGE_KEY,
      partialize: (state) => ({ mode: state.mode }),
      onRehydrateStorage: () => (state) => {
        if (!state) return;
        const resolvedTheme = resolveTheme(state.mode);
        applyTheme(resolvedTheme);
        state.resolvedTheme = resolvedTheme;
      },
    },
  ),
);
