import { MapEmbed } from '@/components/MapEmbed';
import { Magnetic } from '@/components/Magnetic';
import { RevealLines, RevealUp } from '@/components/Reveal';
import { BUSINESS } from '@/lib/data';

/**
 * Финальный экран на --char. Задача одна: чтобы человек за рулём
 * успел схватить телефон и понять, где сворачивать. Поэтому номер
 * набран крупно, а карта занимает половину разворота.
 */
export function CtaMap() {
  return (
    <section className="on-char" aria-labelledby="cta-title">
      <div className="shell grid gap-12 py-[var(--space-section)] lg:grid-cols-2 lg:items-center lg:gap-20">
        <div>
          <p className="label text-wheat">По дороге из Петербурга</p>
          <RevealLines
            as="h2"
            id="cta-title"
            lines={['Сверните', 'на запах']}
            className="t-section mt-5"
          />

          <RevealUp delay={0.15}>
            <address className="mt-10 space-y-6 not-italic">
              <div>
                <p className="label text-dough/45">Телефон</p>
                <Magnetic>
                  <a
                    href={BUSINESS.phone.href}
                    data-cursor="Позвонить"
                    className="price mt-2 block text-[clamp(1.6rem,4.5vw,2.6rem)] leading-none text-wheat transition-opacity duration-micro hover:opacity-80"
                  >
                    {BUSINESS.phone.display}
                  </a>
                </Magnetic>
              </div>

              <div>
                <p className="label text-dough/45">Адрес</p>
                <p className="mt-2 text-[1.05rem] text-dough/90">{BUSINESS.address.full}</p>
              </div>

              <div>
                <p className="label text-dough/45">Как добраться</p>
                <p className="mt-2 text-dough/75">
                  Остановка «{BUSINESS.transit.stop}» — {BUSINESS.transit.distance} пешком.
                  На машине — прямо у Сиверского шоссе, есть где встать.
                </p>
              </div>

              <div>
                <p className="label text-dough/45">Часы</p>
                <p className="mt-2 text-dough/75">{BUSINESS.hoursFallback}</p>
              </div>
            </address>
          </RevealUp>
        </div>

        <MapEmbed className="aspect-[4/3] w-full lg:aspect-[3/4] lg:max-h-[36rem]" />
      </div>
    </section>
  );
}
