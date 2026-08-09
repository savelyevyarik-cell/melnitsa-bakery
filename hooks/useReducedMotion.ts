'use client';

import { useEffect, useState } from 'react';

/**
 * Возвращает true, если пользователь просит убрать движение.
 * На первом рендере всегда false, чтобы SSR и клиент совпали;
 * реальное значение приезжает в эффекте.
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReduced(mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  return reduced;
}
