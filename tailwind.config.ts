import type { Config } from 'tailwindcss';

/**
 * Токены проекта «Помол». Никаких дефолтных теней/радиусов Tailwind:
 * shadow и rounded переопределены под ремесленную пластику — мягкие,
 * тёплые, без «материалдизайновской» серости.
 */
const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './sections/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // <alpha-value> обязателен: без него bg-dough/45 и text-rye/85 не соберутся
        flour: 'rgb(var(--flour-rgb) / <alpha-value>)',
        dough: 'rgb(var(--dough-rgb) / <alpha-value>)',
        crust: 'rgb(var(--crust-rgb) / <alpha-value>)',
        rye: 'rgb(var(--rye-rgb) / <alpha-value>)',
        char: 'rgb(var(--char-rgb) / <alpha-value>)',
        wheat: 'rgb(var(--wheat-rgb) / <alpha-value>)',
      },
      fontFamily: {
        display: 'var(--font-display)',
        body: 'var(--font-body)',
        mono: 'var(--font-mono)',
      },
      borderRadius: {
        // Переосмысленная шкала: почти прямые углы + один «каравайный» радиус
        none: '0',
        seam: '2px',
        crumb: '6px',
        loaf: '14px',
        oven: '28px',
        full: '9999px',
      },
      boxShadow: {
        // Тёплые тени на ржаном пигменте, а не на чёрном
        crumb: '0 1px 2px rgba(36, 28, 22, 0.06)',
        proof: '0 8px 24px -12px rgba(36, 28, 22, 0.22)',
        bake: '0 24px 60px -28px rgba(36, 28, 22, 0.42)',
        lift: '0 40px 90px -40px rgba(36, 28, 22, 0.55)',
      },
      transitionTimingFunction: {
        mill: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      transitionDuration: {
        micro: '200ms',
        enter: '700ms',
        scene: '1200ms',
      },
      maxWidth: {
        shell: '84rem',
      },
      zIndex: {
        base: '10',
        sticky: '20',
        nav: '30',
        overlay: '40',
        cursor: '50',
      },
    },
  },
  plugins: [],
};

export default config;
