'use client';

import { motion } from 'framer-motion';
import { MillCanvas } from '@/components/three/SceneMounts';
import { RevealLetters } from '@/components/Reveal';
import { Magnetic } from '@/components/Magnetic';
import { TransitionLink } from '@/components/Transition';
import { BUSINESS } from '@/lib/data';
import { DUR, EASE_MILL } from '@/lib/motion';

/**
 * Первый экран. Сцена живёт во всю высоту, типографика лежит поверх
 * и сама по себе является главным графическим элементом: H1 набран
 * до 9rem, с отрицательным трекингом и оптическим кернингом.
 *
 * Контент читается и без WebGL — сцена декоративная (aria-hidden),
 * весь смысл в HTML.
 */
export function Hero() {
  return (
    <section className="relative h-[100svh] min-h-[38rem] w-full overflow-hidden">
      <MillCanvas />

      {/* Мучная вуаль снизу: развязывает контраст текста и сцены */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3"
        style={{
          background:
            'linear-gradient(to top, var(--flour) 12%, rgba(247,243,236,0.82) 42%, rgba(247,243,236,0) 100%)',
        }}
      />

      <div className="shell pointer-events-none relative flex h-full flex-col justify-end pb-[clamp(3rem,9vh,6rem)]">
        <motion.p
          className="label mb-6 text-crust"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: DUR.enter, ease: EASE_MILL }}
        >
          Вырица · Сиверское шоссе, 4
        </motion.p>

        <h1 className="t-hero text-char">
          <RevealLetters text="Хлеб" delay={0.5} className="block" />
          <RevealLetters
            text="с пяти утра"
            delay={0.72}
            className="block italic text-crust"
          />
        </h1>

        <div className="mt-8 flex flex-col gap-8 md:mt-10 md:flex-row md:items-end md:justify-between">
          <motion.p
            className="max-w-md text-[1.05rem] leading-relaxed text-rye"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.15, duration: DUR.enter, ease: EASE_MILL }}
          >
            Деревенская пекарня полного цикла: живая закваска, подовая печь и
            очередь из тех, кто едет в Петербург и не может проехать мимо.
          </motion.p>

          <motion.div
            className="pointer-events-auto flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: DUR.enter, ease: EASE_MILL }}
          >
            <Magnetic>
              <TransitionLink
                href="/menu"
                data-cursor="Смотреть"
                className="label inline-flex min-h-[52px] items-center rounded-full bg-char px-8 text-dough transition-colors duration-micro hover:bg-crust"
              >
                Меню и цены
              </TransitionLink>
            </Magnetic>
            <Magnetic>
              <a
                href={BUSINESS.phone.href}
                data-cursor="Позвонить"
                className="label inline-flex min-h-[52px] items-center rounded-full border border-rye/30 px-8 text-rye transition-colors duration-micro hover:border-crust hover:text-crust"
              >
                Заказать торт
              </a>
            </Magnetic>
          </motion.div>
        </div>
      </div>

      {/* Подсказка скролла — она же намёк, что скролл крутит мельницу */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute bottom-5 right-[var(--gutter)] hidden items-center gap-3 md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: DUR.enter }}
      >
        <span className="label text-rye/50">Крутите</span>
        <span className="block h-10 w-px bg-rye/25">
          <motion.span
            className="block h-4 w-px bg-crust"
            animate={{ y: [0, 24, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </motion.div>
    </section>
  );
}
