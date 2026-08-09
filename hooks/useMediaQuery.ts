'use client';

import { useEffect, useState } from 'react';

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(query);
    const apply = () => setMatches(mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [query]);

  return matches;
}

/** Брейкпоинты проекта: 360 / 768 / 1024 / 1440 / 1920 */
export const useIsMobile = () => useMediaQuery('(max-width: 767px)');
export const useIsTouch = () => useMediaQuery('(hover: none), (pointer: coarse)');
