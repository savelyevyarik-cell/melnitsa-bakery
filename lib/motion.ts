/**
 * Моушн-токены. Ровно одна кривая и три длительности на весь сайт —
 * так разные библиотеки (GSAP, Framer Motion, CSS) говорят на одном языке.
 */

export const EASE_MILL = [0.22, 1, 0.36, 1] as const;
export const EASE_MILL_CSS = 'cubic-bezier(0.22, 1, 0.36, 1)';
/** GSAP не понимает массив — своя запись той же кривой */
export const EASE_MILL_GSAP = 'power4.out';

export const DUR = {
  micro: 0.2,
  enter: 0.7,
  scene: 1.2,
} as const;

/** Задержка между буквами в hero-заголовке, сек (спека: 40 мс) */
export const LETTER_STAGGER = 0.04;
/** Задержка между строками при построчном reveal */
export const LINE_STAGGER = 0.09;

export const LENIS_LERP = 0.08;

/** Готовые варианты Framer Motion */
export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: DUR.enter, ease: EASE_MILL },
  },
};

export const stagger = (each = LINE_STAGGER) => ({
  hidden: {},
  show: { transition: { staggerChildren: each } },
});

/** Шторка страничного перехода */
export const curtain = {
  initial: { y: '100%' },
  animate: { y: '100%' },
  exit: { y: '0%' },
};
