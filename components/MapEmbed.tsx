'use client';

import { useRef } from 'react';
import { BUSINESS } from '@/lib/data';
import { useInViewport } from '@/hooks/useInViewport';

/**
 * Карта. Два решения, оба ради производительности и вида:
 *
 * 1. iframe монтируется только когда блок подъезжает к вьюпорту —
 *    иначе виджет карт тянет ~1 МБ на каждой странице и роняет LCP.
 * 2. Тёмная стилизация: чужой iframe нельзя перекрасить изнутри,
 *    поэтому гасим его CSS-фильтром под палитру проекта и кладём
 *    сверху ржаную вуаль, которая уходит по наведению.
 */

const QUERY = encodeURIComponent(
  'Вырица, Сиверское шоссе, 4, пекарня Мельница'
);
const SRC = `https://yandex.ru/map-widget/v1/?text=${QUERY}&z=17`;

export function MapEmbed({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInViewport(ref, '400px');

  return (
    <div
      ref={ref}
      className={[
        'group relative overflow-hidden rounded-loaf bg-char',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {inView ? (
        <iframe
          src={SRC}
          title={`Карта: ${BUSINESS.name}, ${BUSINESS.address.full}`}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0 grayscale-[0.55] invert-[0.9] transition-[filter] duration-scene ease-mill hue-rotate-[170deg] contrast-[0.92] group-hover:grayscale-[0.15]"
        />
      ) : (
        <div className="grid h-full w-full place-items-center">
          <span className="label text-dough/40">Карта подгружается</span>
        </div>
      )}

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-crust/15 opacity-100 transition-opacity duration-scene ease-mill group-hover:opacity-0"
      />

      {/* Текстовый дублёр для тех, у кого iframe заблокирован */}
      <a
        href={`https://yandex.ru/maps/?text=${QUERY}`}
        target="_blank"
        rel="noreferrer noopener"
        data-cursor="Маршрут"
        className="label absolute bottom-4 right-4 rounded-full bg-char/85 px-4 py-2 text-dough backdrop-blur-sm transition-colors duration-micro hover:bg-crust hover:text-char"
      >
        Открыть в картах
      </a>
    </div>
  );
}
