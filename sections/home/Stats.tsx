import { Counter } from '@/components/Counter';
import { RevealRule, RevealUp } from '@/components/Reveal';
import { BUSINESS } from '@/lib/data';

/**
 * Соцдоказательство цифрами. Крупные числа набраны дисплейной антиквой —
 * это графика, а не «блок статистики»: они держат разворот наравне
 * с фотографиями.
 */
export function Stats() {
  const items = [
    { value: BUSINESS.rating.value, decimals: 1, label: 'Рейтинг', note: 'из 5 возможных' },
    { value: BUSINESS.rating.votes, decimals: 0, label: 'Оценок', note: 'от гостей пекарни' },
    { value: BUSINESS.rating.reviews, decimals: 0, label: 'Отзывов', note: 'написаны вручную' },
  ];

  return (
    <section className="section pt-0" aria-label="Оценки гостей">
      <div className="shell">
        <RevealRule />
        <dl className="grid grid-cols-1 divide-y divide-[var(--rye-line)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {items.map((item, i) => (
            <RevealUp key={item.label} delay={i * 0.1} className="py-10 sm:px-8 sm:first:pl-0 sm:last:pr-0">
              <dd className="font-display text-[clamp(3.5rem,9vw,7rem)] leading-[0.85] tracking-[-0.05em] text-char">
                <Counter to={item.value} decimals={item.decimals} />
              </dd>
              <dt className="label mt-5 text-crust">{item.label}</dt>
              <p className="mt-2 text-[0.95rem] text-rye/70">{item.note}</p>
            </RevealUp>
          ))}
        </dl>
        <RevealRule />
      </div>
    </section>
  );
}
