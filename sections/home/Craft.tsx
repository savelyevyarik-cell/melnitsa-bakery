'use client';

import Image from 'next/image';
import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RevealLines } from '@/components/Reveal';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useIsomorphicLayoutEffect } from '@/hooks/useIsomorphicLayoutEffect';

/**
 * «Мы печём с 5 утра» — горизонтальный трек.
 *
 * Десктоп: секция пиннится, трек едет по X от скролла (scrub).
 * Мобильные: тот же список превращается в нативную свайп-карусель
 * со scroll-snap — никакого пиннинга, никакого перехвата скролла
 * пальцем. Это две разные механики, а не «сжатая десктопная».
 */

const SHOTS = [
  {
    src: '/images/baker-rye.webp',
    alt: 'Пекарь выносит из печи противень с ржаными подовыми хлебами',
    label: '05:10',
    caption: 'Первая партия ржаного идёт на витрину',
    w: 1189,
    h: 1080,
  },
  {
    src: '/images/hands-dough.webp',
    alt: 'Чёрно-белый крупный план рук в муке над шарами теста',
    label: '05:40',
    caption: 'Тесто делят на руки — весы тут не главный инструмент',
    w: 1035,
    h: 1280,
  },
  {
    src: '/images/karavai-oven.webp',
    alt: 'Свадебный каравай выезжает из печи в тёплом утреннем свете',
    label: '07:20',
    caption: 'Каравай под сегодняшнюю свадьбу выезжает из печи',
    w: 1181,
    h: 787,
  },
  {
    src: '/images/confectioner-cake.webp',
    alt: 'Кондитер выравнивает крем на торте',
    label: '09:00',
    caption: 'Кондитерский цех берётся за заказы на выходные',
    w: 719,
    h: 830,
  },
];

export function Craft() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const reduced = useReducedMotion();

  useIsomorphicLayoutEffect(() => {
    if (reduced) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        const el = track.current;
        const wrap = section.current;
        if (!el || !wrap) return;

        const distance = () => el.scrollWidth - window.innerWidth + 96;

        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top top',
            end: () => '+=' + distance(),
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        return () => tween.kill();
      });
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={section}
      className="section relative [overflow-x:clip]"
      aria-labelledby="craft-title"
    >
      <div className="shell">
        <p className="label text-crust">Один день</p>
        <RevealLines
          as="h2"
          lines={['Мы печём', 'с пяти утра']}
          className="t-section mt-5"
        />
        <p className="mt-6 max-w-lg text-rye/85">
          К открытию на прилавке уже стоит хлеб, который начали делать накануне
          вечером. Дальше день идёт партиями: пирожки, пряники, торты под дату.
        </p>
      </div>

      <ul
        ref={track}
        className="no-scrollbar mt-14 flex gap-5 overflow-x-auto px-[var(--gutter)] pb-4 [scroll-snap-type:x_mandatory] md:mt-20 md:overflow-visible md:pb-0 md:[scroll-snap-type:none]"
      >
        {SHOTS.map((shot, i) => (
          <li
            key={shot.src + shot.label}
            className="w-[78vw] shrink-0 [scroll-snap-align:center] sm:w-[58vw] md:w-[clamp(22rem,34vw,32rem)]"
          >
            <figure className="flex h-full flex-col">
              <div className="relative aspect-[4/5] overflow-hidden rounded-loaf bg-dough">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 767px) 78vw, 34vw"
                  className="object-cover"
                />
                <span className="price absolute left-4 top-4 rounded-full bg-[var(--flour-veil)] px-3 py-1 text-sm text-char backdrop-blur-sm">
                  {shot.label}
                </span>
              </div>
              <figcaption className="mt-4 max-w-[34ch] text-[0.95rem] leading-relaxed text-rye/85">
                {shot.caption}
              </figcaption>
            </figure>
            <span className="sr-only">{`Кадр ${i + 1} из ${SHOTS.length}`}</span>
          </li>
        ))}
      </ul>

      <p className="shell mt-6 md:hidden">
        <span className="label text-rye/45">Листайте вбок</span>
      </p>
    </section>
  );
}
