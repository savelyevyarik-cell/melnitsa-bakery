import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { MenuGrid } from '@/sections/MenuGrid';
import { pageMeta } from '@/lib/seo';
import { BUSINESS } from '@/lib/data';

export const metadata: Metadata = pageMeta({
  title: 'Меню и цены',
  description:
    'Хлеб «Мельница» 180 ₽, багет 110 ₽, пирожки от 100 ₽, «Молочная девочка» 230 ₽, меренговый рулет от 1800 ₽. Полное меню пекарни в Вырице.',
  path: '/menu',
  image: '/images/showcase.webp',
  imageAlt: 'Витрина пекарни «Мельница» с тортами и ценниками',
});

export default function MenuPage() {
  return (
    <>
      <PageHeader
        eyebrow="Витрина"
        titleLines={['Меню']}
        lead="Ассортимент меняется в течение дня: хлеб уходит к обеду, пирожки допекаем партиями. Точное наличие на сегодня всегда можно уточнить по телефону."
        aside={
          <a
            href={BUSINESS.phone.href}
            data-cursor="Позвонить"
            className="label inline-flex min-h-[52px] items-center rounded-full border border-rye/30 px-7 text-rye transition-colors duration-micro hover:border-crust hover:text-crust"
          >
            Спросить о наличии
          </a>
        }
      />
      <MenuGrid />
    </>
  );
}
