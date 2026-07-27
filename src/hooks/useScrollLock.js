import { useEffect } from 'react';

let lockCount = 0;

/* Locks background scroll while any overlay using this hook is active.
   Reference-counted so stacked modals/drawers don't unlock each other early. */
export function useScrollLock(active) {
  useEffect(() => {
    if (!active) return undefined;
    lockCount += 1;
    document.body.classList.add('scroll-locked');
    return () => {
      lockCount = Math.max(0, lockCount - 1);
      if (lockCount === 0) document.body.classList.remove('scroll-locked');
    };
  }, [active]);
}
