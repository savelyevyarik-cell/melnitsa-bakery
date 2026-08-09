import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { LoafTimeline } from '@/sections/about/LoafTimeline';
import { RevealLines, RevealUp } from '@/components/Reveal';
import { pageMeta } from '@/lib/seo';
import { BUSINESS } from '@/lib/data';

export const metadata: Metadata = pageMeta({
  title: 'О пекарне',
  description:
    'Как устроена пекарня «Мельница»: живая закваска, ручной замес, долгая расстойка и подовая печь. Путь буханки от закваски до прилавка.',
  path: '/about',
  image: '/images/hands-dough.webp',
  imageAlt: 'Руки пекаря в муке над тестом',
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Полный цикл"
        titleLines={['Путь', 'буханки']}
        lead="«Мельница» делает всё у себя: от кормления закваски до росписи пряника. Ничего не привозится замороженным, ничего не допекается из чужой заготовки. Отсюда и цена, и очередь."
      />

      <LoafTimeline />

      <section className="on-char">
        <div className="shell grid gap-12 py-[var(--space-section)] lg:grid-cols-2 lg:items-center">
          <RevealLines
            as="h2"
            lines={['Почему сюда', 'едут из города']}
            className="t-section"
          />
          <RevealUp delay={0.1}>
            <div className="space-y-5 text-dough/85">
              <p>
                Вырица — дачное место, и мимо «Мельницы» проходит дорога, по
                которой в воскресенье вечером возвращаются в Петербург. Половина
                гостей заезжает «на пять минут за кофе» и уезжает с пакетом хлеба.
              </p>
              <p>
                Вторая половина приезжает специально: за пряниками с росписью под
                конкретный повод и за тортами, которые здесь пекут под дату, а не
                достают из витрины.
              </p>
              <p className="price pt-3 text-xl text-wheat">
                {BUSINESS.rating.value.toLocaleString('ru-RU', { minimumFractionDigits: 1 })} · {BUSINESS.rating.votes} оценок · {BUSINESS.rating.reviews} отзывов
              </p>
            </div>
          </RevealUp>
        </div>
      </section>
    </>
  );
}
