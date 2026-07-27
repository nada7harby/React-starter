import { createContext, useContext, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocaleStore, dirForLocale } from '@/stores/localeStore';

const DirectionContext = createContext(null);

/* Centralized i18n + direction system. Keeps <html lang>/<html dir>,
   i18next's active language, and the persisted locale store all in sync. */
export function DirectionProvider({ children }) {
  const locale = useLocaleStore((s) => s.locale);
  const direction = useLocaleStore((s) => s.direction);
  const setLocale = useLocaleStore((s) => s.setLocale);
  const { i18n } = useTranslation();

  useEffect(() => {
    if (i18n.language !== locale) {
      i18n.changeLanguage(locale);
    }
    document.documentElement.setAttribute('lang', locale);
    document.documentElement.setAttribute('dir', dirForLocale(locale));
  }, [locale, i18n]);

  const value = { locale, direction, setLocale, isRtl: direction === 'rtl' };

  return <DirectionContext.Provider value={value}>{children}</DirectionContext.Provider>;
}

export function useDirectionContext() {
  const ctx = useContext(DirectionContext);
  if (!ctx) throw new Error('useDirectionContext must be used within DirectionProvider');
  return ctx;
}
