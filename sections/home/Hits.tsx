import { ProductCard } from '@/components/ProductCard';
import { RevealLines, RevealRule } from '@/components/Reveal';
import { TransitionLink } from '@/components/Transition';
import { HITS } from '@/lib/data';

export function Hits() {
  return (
    <section className="section" aria-labelledby="hits-title">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label text-crust">Разбирают первыми</p>
            <RevealLines as="h2" id="hits-title" lines={['Хиты витрины']} className="t-section mt-5" />
          </div>
          <TransitionLink
            href="/menu"
            data-cursor="Смотреть"
            className="label inline-flex min-h-[44px] items-center border-b border-rye/30 pb-1 text-rye transition-colors duration-micro hover:border-crust hover:text-crust"
          >
            Всё меню
          </TransitionLink>
        </div>

        <RevealRule className="mt-8" />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HITS.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} priority={i < 2} />
          ))}
        </div>
      </div>
    </section>
  );
}
