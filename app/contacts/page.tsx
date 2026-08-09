import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { MapEmbed } from '@/components/MapEmbed';
import { GrainCanvas } from '@/components/three/SceneMounts';
import { RevealRule, RevealUp } from '@/components/Reveal';
import { Magnetic } from '@/components/Magnetic';
import { pageMeta } from '@/lib/seo';
import { BUSINESS } from '@/lib/data';

export const metadata: Metadata = pageMeta({
  title: 'Контакты',
  description:
    'Пекарня «Мельница»: Вырица, Сиверское шоссе, 4. Телефон +7 (921) 444-41-70. Остановка «Вырица — Лесхоз» в 257 метрах.',
  path: '/contacts',
  image: '/images/baker-rye.webp',
  imageAlt: 'Пекарь выносит противень с ржаными хлебами',
});

const ROUTE = [
  {
    title: 'На машине',
    text: 'Из Петербурга — по Киевскому шоссе на Гатчину, дальше на Вырицу. Пекарня стоит прямо у Сиверского шоссе, парковка вдоль дороги.',
  },
  {
    title: 'На электричке',
    text: 'До станции Вырица с Витебского вокзала, дальше автобусом или пешком в сторону Сиверского шоссе.',
  },
  {
    title: 'Автобусом',
    text: `Ближайшая остановка — «${BUSINESS.transit.stop}». От неё до дверей ${BUSINESS.transit.distance}, около трёх минут пешком.`,
  },
];

export default function ContactsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Как нас найти"
        titleLines={['Контакты']}
        lead="Мы в Вырице, на Сиверском шоссе — там, где дачная дорога выходит к трассе на Петербург. Заехать проще, чем кажется."
        aside={
          <Magnetic>
            <a
              href={BUSINESS.phone.href}
              data-cursor="Позвонить"
              className="price inline-flex min-h-[56px] items-center rounded-full bg-char px-8 text-[1.15rem] text-dough transition-colors duration-micro hover:bg-crust"
            >
              {BUSINESS.phone.display}
            </a>
          </Magnetic>
        }
      />

      <div className="shell grid gap-10 pb-[var(--space-section)] lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        {/* Реквизиты */}
        <div>
          <dl className="space-y-8">
            <div>
              <dt className="label text-crust">Адрес</dt>
              <dd className="t-lead mt-3 text-char">{BUSINESS.address.full}</dd>
            </div>

            <RevealRule />

            <div>
              <dt className="label text-crust">Телефон</dt>
              <dd className="mt-3">
                <a
                  href={BUSINESS.phone.href}
                  data-cursor="Позвонить"
                  className="price text-[clamp(1.5rem,4vw,2.2rem)] leading-none text-char transition-colors duration-micro hover:text-crust"
                >
                  {BUSINESS.phone.display}
                </a>
              </dd>
            </div>

            <RevealRule />

            <div>
              <dt className="label text-crust">Часы работы</dt>
              {/* График заказчик не передавал — вместо выдуманных цифр
                  честная формулировка и телефон рядом */}
              <dd className="mt-3 text-rye/85">{BUSINESS.hoursFallback}</dd>
            </div>

            <RevealRule />

            <div>
              <dt className="label text-crust">Сайт</dt>
              <dd className="mt-3">
                <a
                  href={BUSINESS.siteHref}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-rye underline-offset-4 transition-colors duration-micro hover:text-crust hover:underline"
                >
                  {BUSINESS.site}
                </a>
              </dd>
            </div>
          </dl>

          <RevealUp delay={0.1}>
            <div className="mt-12 flex items-center gap-6 rounded-loaf border border-rye/15 bg-dough/35 p-6">
              {/* Тонкий 3D-акцент: одно зерно, ничего больше */}
              <div className="h-24 w-20 shrink-0">
                <GrainCanvas />
              </div>
              <p className="text-[0.95rem] leading-relaxed text-rye/85">
                Рейтинг{' '}
                <span className="price text-char">
                  {BUSINESS.rating.value.toLocaleString('ru-RU', { minimumFractionDigits: 1 })}
                </span>{' '}
                по {BUSINESS.rating.votes} оценкам и {BUSINESS.rating.reviews} отзывам.
                Спасибо, что доезжаете.
              </p>
            </div>
          </RevealUp>
        </div>

        {/* Карта и маршрут */}
        <div className="space-y-10">
          <MapEmbed className="aspect-[4/3] w-full" />

          <div>
            <h2 className="t-sub">Как добраться</h2>
            <ol className="mt-7 space-y-7">
              {ROUTE.map((r, i) => (
                <RevealUp key={r.title} delay={i * 0.08}>
                  <li className="flex gap-5">
                    <span className="price text-crust/45">{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <h3 className="label text-char">{r.title}</h3>
                      <p className="mt-2 max-w-md text-[0.97rem] leading-relaxed text-rye/85">
                        {r.text}
                      </p>
                    </div>
                  </li>
                </RevealUp>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </>
  );
}
