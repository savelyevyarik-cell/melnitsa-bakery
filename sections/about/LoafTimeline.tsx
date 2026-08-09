'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useIsomorphicLayoutEffect } from '@/hooks/useIsomorphicLayoutEffect';
import { LoafCanvas } from '@/components/three/SceneMounts';
import { RevealClip, RevealUp } from '@/components/Reveal';
import { LOAF_STAGES } from '@/lib/data';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * «Путь буханки» — scroll-storytelling.
 *
 * Слева липнет 3D-буханка, её поворот жёстко привязан к прогрессу
 * прохождения секции: за пять этапов хлеб делает полный оборот.
 * Справа едут этапы, активный подсвечивается — читателю всегда видно,
 * где он в истории.
 *
 * progressRef — обычный ref, а не state: обновление 60 раз в секунду
 * через setState перерисовывало бы всё дерево.
 */
export function LoafTimeline() {
  const section = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();

  useIsomorphicLayoutEffect(() => {
    if (reduced) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          progressRef.current = self.progress;
          const i = Math.min(
            LOAF_STAGES.length - 1,
            Math.floor(self.progress * LOAF_STAGES.length)
          );
          setActive((prev) => (prev === i ? prev : i));
        },
      });
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <div ref={section} className="shell grid gap-12 pb-[var(--space-section)] lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
      {/* Липкая колонка со сценой */}
      <div className="hidden lg:block">
        <div className="sticky top-[22vh] flex h-[56vh] flex-col">
          <div className="relative flex-1">
            <LoafCanvas progressRef={progressRef} />
          </div>

          <div className="mt-6">
            <div className="rule" />
            <ol className="mt-5 space-y-2">
              {LOAF_STAGES.map((s, i) => (
                <li key={s.n} className="flex items-baseline gap-4">
                  <span
                    className={[
                      'price text-sm transition-colors duration-enter ease-mill',
                      i === active ? 'text-crust' : 'text-rye/35',
                    ].join(' ')}
                  >
                    {s.n}
                  </span>
                  <span
                    className={[
                      'label transition-colors duration-enter ease-mill',
                      i === active ? 'text-char' : 'text-rye/35',
                    ].join(' ')}
                  >
                    {s.title}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* Этапы */}
      <ol className="space-y-[clamp(4rem,10vh,8rem)]">
        {LOAF_STAGES.map((stage, i) => (
          <li key={stage.n} className="grid gap-6">
            <div className="flex items-baseline gap-5">
              <span className="price text-[clamp(2.5rem,6vw,4rem)] leading-none text-crust/35">
                {stage.n}
              </span>
              <div>
                <h2 className="t-sub">{stage.title}</h2>
                <p className="label mt-3 text-crust">{stage.lead}</p>
              </div>
            </div>

            <RevealClip className="relative aspect-[16/10] overflow-hidden rounded-loaf bg-dough">
              <Image
                src={stage.image}
                alt={stage.alt}
                fill
                loading={i === 0 ? 'eager' : 'lazy'}
                priority={i === 0}
                sizes="(max-width: 1023px) 92vw, 52vw"
                className={`object-cover ${stage.pos}`}
              />
            </RevealClip>

            <RevealUp>
              <p className="max-w-xl leading-relaxed text-rye/85">{stage.text}</p>
            </RevealUp>
          </li>
        ))}
      </ol>
    </div>
  );
}
