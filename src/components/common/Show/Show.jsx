import { useBreakpoint } from '@/hooks/useBreakpoint';

/* <Show above="lg">Desktop nav</Show>  <Show below="lg">Mobile nav</Show>
   Exactly one of `above`/`below` is expected. */
export function Show({ above, below, children }) {
  const meetsAbove = useBreakpoint(above ?? 'xs');
  const meetsBelow = !useBreakpoint(below ?? '3xl');

  if (above && !meetsAbove) return null;
  if (below && !meetsBelow) return null;
  return children;
}
