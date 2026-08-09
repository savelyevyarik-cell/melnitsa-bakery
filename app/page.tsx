import type { Metadata } from 'next';
import { Hero } from '@/sections/home/Hero';
import { Craft } from '@/sections/home/Craft';
import { Hits } from '@/sections/home/Hits';
import { Stats } from '@/sections/home/Stats';
import { Reviews } from '@/sections/home/Reviews';
import { CtaMap } from '@/sections/home/CtaMap';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Мельница — деревенская пекарня в Вырице',
  description:
    'Хлеб на живой закваске, пирожки с пяти утра, торты и пряники на заказ. Пекарня «Мельница», Вырица, Сиверское шоссе, 4. Рейтинг 5,0 по 135 оценкам.',
  path: '/',
});

/**
 * Порядок секций повторяет метафору «Помол»:
 * зерно и мельница (Hero) → мука и руки (Craft) → тесто и печь (Hits)
 * → хлеб на столе (Stats, Reviews) → дорога к пекарне (CtaMap).
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Craft />
      <Hits />
      <Stats />
      <Reviews />
      <CtaMap />
    </>
  );
}
