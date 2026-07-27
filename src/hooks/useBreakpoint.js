import { useMediaQuery } from './useMediaQuery';
import { breakpoints } from '@/config/responsive.config';

/* Returns true when the viewport is at or above the given breakpoint key. */
export function useBreakpoint(key) {
  return useMediaQuery(`(min-width: ${breakpoints[key]}px)`);
}

export function useIsMobile() {
  return !useBreakpoint('md');
}

export function useIsTablet() {
  const aboveMd = useBreakpoint('md');
  const aboveLg = useBreakpoint('lg');
  return aboveMd && !aboveLg;
}

export function useIsDesktop() {
  return useBreakpoint('lg');
}
