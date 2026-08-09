'use client';

import { useEffect, useLayoutEffect } from 'react';

/**
 * useLayoutEffect на сервере печатает предупреждение React.
 * GSAP-инициализацию надо ставить именно в layout-фазу, поэтому
 * подменяем хук на useEffect только во время SSR.
 */
export const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;
