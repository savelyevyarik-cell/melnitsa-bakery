import type { Metadata } from 'next';
import Image from 'next/image';
import { PageHeader } from '@/components/PageHeader';
import { OrderForm } from '@/sections/OrderForm';
import { RevealClip, RevealLines, RevealUp } from '@/components/Reveal';
import { pageMeta } from '@/lib/seo';
import { PRODUCTS, formatPrice } from '@/lib/data';

export const metadata: Metadata = pageMeta({
  title: 'Торты на заказ',
  description:
    '«Молочная девочка», меренговый рулет от 1800 ₽, свадебные караваи и пряники с росписью. Печём под дату. Пекарня «Мельница», Вырица.',
  path: '/cakes',
  image: '/images/confectioner-cake.webp',
  imageAlt: 'Кондитер пекарни «Мельница» выравнивает крем на торте',
});

/** Витрина заказных позиций — отбираем из общего меню, а не дублируем данные */
const SHOWCASE_IDS = ['milk-girl-slice', 'meringue-roll', 'karavai', 'gingerbread'];

const SHOWCASE_IMAGES: Record<string, { src: string; alt: string }> = {
  'milk-girl-slice': {
    src: '/images/showcase.webp',
    alt: 'Торт «Молочная девочка» на витрине пекарни',
  },
  'meringue-roll': {
    src: '/images/confectioner-cake.webp',
    alt: 'Кондитер выравнивает крем на будущем рулете',
  },
  karavai: {
    src: '/images/karavai-oven.webp',
    alt: 'Свадебный каравай с лепным декором выезжает из печи',
  },
  gingerbread: {
    src: '/images/donuts.webp',
    alt: 'Сдоба в сахарной пудре на деревянных досках',
  },
};

export default function CakesPage() {
  const items = SHOWCASE_IDS.map((id) => PRODUCTS.find((p) => p.id === id)!).filter(Boolean);

  return (
    <>
      <PageHeader
        eyebrow="Под дату"
        titleLines={['Торты', 'на заказ']}
        lead="Свадебный каравай, «Молочная девочка» на двадцать человек, пряник с Муми-троллями для конкретного ребёнка. Мы не достаём заготовку из морозилки — печём под ваш день."
      />

      {/* Витрина: крупные развороты вместо мелкой сетки —
          заказной торт продаётся размером фотографии */}
      <div className="shell space-y-[clamp(4rem,9vh,7rem)] pb-[var(--space-section)]">
        {items.map((p, i) => {
          const img = SHOWCASE_IMAGES[p.id];
          const flip = i % 2 === 1;
          return (
            <article
              key={p.id}
              className={`grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16 ${
                flip ? 'lg:[&>figure]:order-2' : ''
              }`}
            >
              <RevealClip
                className="relative aspect-[4/3] overflow-hidden rounded-loaf bg-dough"
                delay={0}
              >
                <figure className="h-full w-full">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    priority={i === 0}
                    loading={i === 0 ? undefined : 'lazy'}
                    sizes="(max-width: 1023px) 92vw, 46vw"
                    className="object-cover"
                  />
                </figure>
              </RevealClip>

              <RevealUp delay={0.1}>
                <p className="price text-sm text-crust">{String(i + 1).padStart(2, '0')}</p>
                <h2 className="t-sub mt-4">{p.title}</h2>
                <p className="mt-5 max-w-md leading-relaxed text-rye/85">{p.composition}</p>
                <p className="price mt-7 text-[1.7rem] text-crust">{formatPrice(p)}</p>
              </RevealUp>
            </article>
          );
        })}
      </div>

      {/* Форма */}
      <section className="section on-char" aria-labelledby="order-title">
        <div className="shell">
          <div className="max-w-2xl">
            <p className="label text-wheat">Заявка</p>
            <RevealLines
              as="h2"
              id="order-title"
              lines={['Расскажите', 'про повод']}
              className="t-section mt-5"
            />
            <p className="mt-6 text-dough/75">
              Чем раньше — тем спокойнее: на выходные и праздники даты разбирают
              за неделю-полторы. Минимальный срок — два дня.
            </p>
          </div>

          {/* Форма живёт на мучном острове внутри тёмной секции:
              светлые поля читаются лучше, чем тёмные инпуты на тёмном */}
          <div className="mt-12 rounded-oven bg-flour p-6 md:p-10 lg:p-14">
            <OrderForm />
          </div>
        </div>
      </section>
    </>
  );
}
