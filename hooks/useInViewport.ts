'use client';

import { useEffect, useState, type RefObject } from 'react';

/**
 * Нужна, чтобы ставить three.js-сцены на паузу за пределами вьюпорта.
 * rootMargin даёт запас, чтобы сцена успела «проснуться» до появления.
 */
export function useInViewport(
  ref: RefObject<Element>,
  rootMargin = '200px'
): boolean {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);

  return inView;
}
