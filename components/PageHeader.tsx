import type { ReactNode } from 'react';
import { RevealLines, RevealRule, RevealUp } from './Reveal';

/**
 * Шапка внутренней страницы. Одинаковая на всех пяти — так переходы
 * между разделами читаются как листание одной книги, а не как прыжки
 * между разными сайтами.
 */
export function PageHeader({
  eyebrow,
  titleLines,
  lead,
  aside,
}: {
  eyebrow: string;
  titleLines: string[];
  lead: string;
  aside?: ReactNode;
}) {
  return (
    <header className="shell pb-[var(--space-block)] pt-[clamp(8rem,18vh,12rem)]">
      <p className="label text-crust">{eyebrow}</p>
      <RevealLines as="h1" lines={titleLines} className="t-hero mt-6" />
      <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <RevealUp delay={0.1}>
          <p className="max-w-xl text-[1.05rem] leading-relaxed text-rye/85">{lead}</p>
        </RevealUp>
        {aside && <RevealUp delay={0.2}>{aside}</RevealUp>}
      </div>
      <RevealRule className="mt-12" delay={0.25} />
    </header>
  );
}
