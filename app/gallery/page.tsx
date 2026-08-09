import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { GalleryGrid } from '@/sections/GalleryGrid';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Галерея',
  description:
    'Как выглядит пекарня «Мельница» изнутри: подовые хлеба, каравай в печи, кондитерский цех, витрина и пончики в пудре.',
  path: '/gallery',
  image: '/images/donuts.webp',
  imageAlt: 'Пончики в сахарной пудре на деревянных досках',
});

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Съёмка в цеху"
        titleLines={['Галерея']}
        lead="Ни одного стокового кадра: всё снято здесь, в Вырице, в рабочий день. Нажмите на фото, чтобы рассмотреть — листается стрелками и свайпом."
      />
      <GalleryGrid />
    </>
  );
}
