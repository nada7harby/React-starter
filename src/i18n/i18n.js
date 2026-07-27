import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { appConfig } from '@/config/app.config';
import en from './locales/en/common.json';
import ar from './locales/ar/common.json';

i18n.use(initReactI18next).init({
  resources: {
    en: { common: en },
    ar: { common: ar },
  },
  lng: appConfig.defaultLocale,
  fallbackLng: appConfig.defaultLocale,
  defaultNS: 'common',
  interpolation: { escapeValue: false },
  returnEmptyString: false,
});

export default i18n;
