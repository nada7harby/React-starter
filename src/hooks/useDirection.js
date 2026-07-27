import { useLocaleStore } from '@/stores/localeStore';

export function useDirection() {
  const locale = useLocaleStore((s) => s.locale);
  const direction = useLocaleStore((s) => s.direction);
  const setLocale = useLocaleStore((s) => s.setLocale);
  return { locale, direction, setLocale, isRtl: direction === 'rtl' };
}
