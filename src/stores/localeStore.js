import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { appConfig } from '@/config/app.config';

export function dirForLocale(locale) {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

function applyDocumentLocale(locale) {
  const dir = dirForLocale(locale);
  document.documentElement.setAttribute('lang', locale);
  document.documentElement.setAttribute('dir', dir);
}

export const useLocaleStore = create(
  persist(
    (set) => ({
      locale: appConfig.defaultLocale,
      direction: dirForLocale(appConfig.defaultLocale),

      setLocale: (locale) => {
        applyDocumentLocale(locale);
        set({ locale, direction: dirForLocale(locale) });
      },
    }),
    {
      name: appConfig.localeStorageKey,
      onRehydrateStorage: () => (state) => {
        if (!state) return;
        applyDocumentLocale(state.locale);
      },
    },
  ),
);
