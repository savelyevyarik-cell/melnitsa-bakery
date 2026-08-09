'use client';

import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { GALLERY } from '@/lib/data';
import { DUR, EASE_MILL } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Masonry + лайтбокс.
 *
 * Сетка — CSS columns: реальная кладка по высоте кадров, без JS-раскладки
 * и без прыжков при загрузке (высоты известны заранее из данных).
 *
 * Раскрытие — shared layout animation: у миниатюры и у большого кадра
 * один layoutId, поэтому Framer Motion сам морфит одно в другое,
 * а не показывает новую картинку поверх.
 *
 * Навигация: стрелки, Escape, свайп (drag по X) и кнопки — на случай,
 * если у человека нет ни клавиатуры, ни жестов.
 */
export function GalleryGrid() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const reduced = useReducedMotion();

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setOpenIndex((i) => (i === null ? null : (i + dir + GALLERY.length) % GALLERY.length)),
    []
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [openIndex, close, step]);

  const current = openIndex === null ? null : GALLERY[openIndex];

  return (
    <div className="shell pb-[var(--space-section)]">
      <ul className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>li]:mb-5 [&>li]:break-inside-avoid">
        {GALLERY.map((shot, i) => (
          <li key={shot.src}>
            <motion.button
              type="button"
              layoutId={reduced ? undefined : `shot-${shot.src}`}
              onClick={() => setOpenIndex(i)}
              data-cursor="Смотреть"
              aria-label={`Открыть: ${shot.caption}`}
              className="group relative block w-full overflow-hidden rounded-loaf bg-dough"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: DUR.enter, ease: EASE_MILL, delay: (i % 3) * 0.08 }}
              data-reveal
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                width={shot.w}
                height={shot.h}
                loading={i < 3 ? 'eager' : 'lazy'}
                priority={i < 2}
                sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 30vw"
                className="h-auto w-full transition-transform duration-scene ease-mill group-hover:scale-[1.03]"
              />
              <span className="label absolute bottom-3 left-3 rounded-full bg-[var(--flour-veil)] px-3 py-1.5 text-char opacity-0 backdrop-blur-sm transition-opacity duration-micro group-hover:opacity-100 group-focus-visible:opacity-100">
                {shot.caption}
              </span>
            </motion.button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {current && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={current.caption}
            className="fixed inset-0 z-overlay flex flex-col bg-char/96 p-4 backdrop-blur-sm md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DUR.micro }}
            onClick={close}
          >
            <div className="flex items-center justify-between gap-4">
              <p className="label text-dough/60">
                {String((openIndex ?? 0) + 1).padStart(2, '0')} / {String(GALLERY.length).padStart(2, '0')}
              </p>
              <button
                type="button"
                onClick={close}
                aria-label="Закрыть"
                className="label grid min-h-[44px] min-w-[44px] place-items-center rounded-full border border-[var(--flour-line)] px-4 text-dough transition-colors duration-micro hover:border-wheat hover:text-wheat"
              >
                Esc
              </button>
            </div>

            <motion.figure
              layoutId={reduced ? undefined : `shot-${current.src}`}
              className="mx-auto flex min-h-0 w-full max-w-5xl flex-1 flex-col items-center justify-center py-4"
              onClick={(e) => e.stopPropagation()}
              drag={reduced ? false : 'x'}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.16}
              onDragEnd={(_, info) => {
                if (info.offset.x < -70) step(1);
                if (info.offset.x > 70) step(-1);
              }}
            >
              <Image
                src={current.src}
                alt={current.alt}
                width={current.w}
                height={current.h}
                sizes="(max-width: 1023px) 96vw, 70vw"
                className="max-h-[70vh] w-auto rounded-loaf object-contain"
              />
              <figcaption className="label mt-6 text-dough/70">{current.caption}</figcaption>
            </motion.figure>

            <div
              className="flex items-center justify-center gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Предыдущее фото"
                className="label min-h-[48px] rounded-full border border-[var(--flour-line)] px-6 text-dough transition-colors duration-micro hover:border-wheat hover:text-wheat"
              >
                Назад
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Следующее фото"
                className="label min-h-[48px] rounded-full border border-[var(--flour-line)] px-6 text-dough transition-colors duration-micro hover:border-wheat hover:text-wheat"
              >
                Вперёд
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
