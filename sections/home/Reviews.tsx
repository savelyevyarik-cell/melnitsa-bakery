'use client';

import { RevealLines } from '@/components/Reveal';
import { REVIEWS } from '@/lib/data';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Бесшовная вертикальная лента отзывов.
 *
 * Приём: список рендерится дважды и вся колонка едет вверх ровно на
 * половину своей высоты — в момент стыка кадр идентичен нулевому,
 * поэтому шва не видно. Дубль помечен aria-hidden, чтобы скринридер
 * не читал отзывы по два раза.
 *
 * Отзывы реальные и цитируются дословно.
 */
export function Reviews() {
  const reduced = useReducedMotion();
  const loop = [...REVIEWS, ...REVIEWS, ...REVIEWS];

  return (
    <section className="section on-char overflow-hidden" aria-labelledby="reviews-title">
      <div className="shell grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <p className="label text-wheat">68 отзывов</p>
          <RevealLines
            as="h2"
            id="reviews-title"
            lines={['Что говорят', 'на выходе']}
            className="t-section mt-5"
          />
          <p className="mt-6 max-w-sm text-dough/70">
            Ничего не переписывали и не приглаживали — так, как гости написали
            сами.
          </p>
        </div>

        <div className="relative h-[26rem] md:h-[30rem]">
          {/* растушёвка краёв, чтобы лента не обрубалась ножом */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 z-base h-24"
            style={{ background: 'linear-gradient(to bottom, var(--char), transparent)' }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 z-base h-24"
            style={{ background: 'linear-gradient(to top, var(--char), transparent)' }}
          />

          <div className="h-full overflow-hidden">
            <div className={reduced ? 'space-y-5 overflow-y-auto' : 'marquee-col space-y-5'}>
              {(reduced ? REVIEWS : loop).map((r, i) => (
                <figure
                  key={r.author + i}
                  aria-hidden={!reduced && i >= REVIEWS.length}
                  className="rounded-loaf border border-[var(--flour-line)] bg-[rgba(247,243,236,0.04)] p-6"
                >
                  <blockquote className="text-[1.02rem] leading-relaxed text-dough/90">
                    «{r.text}»
                  </blockquote>
                  <figcaption className="label mt-5 text-wheat">{r.author}</figcaption>
                </figure>
              ))}
              {/* второй проход для бесшовности */}
              {!reduced &&
                loop.map((r, i) => (
                  <figure
                    key={'dup' + r.author + i}
                    aria-hidden
                    className="rounded-loaf border border-[var(--flour-line)] bg-[rgba(247,243,236,0.04)] p-6"
                  >
                    <blockquote className="text-[1.02rem] leading-relaxed text-dough/90">
                      «{r.text}»
                    </blockquote>
                    <figcaption className="label mt-5 text-wheat">{r.author}</figcaption>
                  </figure>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
