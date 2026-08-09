'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, LayoutGroup } from 'framer-motion';
import { ProductCard } from '@/components/ProductCard';
import { CATEGORIES, PRODUCTS, plural, type Category } from '@/lib/data';

/**
 * Меню с фильтром без перезагрузки.
 *
 * Перестроение сетки — FLIP через layout="position" у Framer Motion:
 * карточки не «моргают», а физически переезжают на новые места.
 * Позиция, а не полный layout, — чтобы не анимировать ширину карточки
 * и не ловить дрожание текста внутри.
 */

type Filter = Category | 'all';

export function MenuGrid() {
  const [filter, setFilter] = useState<Filter>('all');

  const items = useMemo(
    () => (filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter)),
    [filter]
  );

  const activeNote =
    filter === 'all'
      ? 'Всё, что бывает на витрине и под заказ'
      : CATEGORIES.find((c) => c.id === filter)?.note ?? '';

  return (
    <div className="shell pb-[var(--space-section)]">
      <div
        role="group"
        aria-label="Фильтр по категориям"
        className="no-scrollbar -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] pb-2 md:mx-0 md:flex-wrap md:px-0"
      >
        {([{ id: 'all', title: 'Всё' }, ...CATEGORIES] as { id: Filter; title: string }[]).map(
          (c) => {
            const active = filter === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setFilter(c.id)}
                aria-pressed={active}
                className={[
                  'label min-h-[44px] shrink-0 rounded-full border px-5 transition-colors duration-micro',
                  active
                    ? 'border-char bg-char text-dough'
                    : 'border-rye/25 text-rye/80 hover:border-crust hover:text-crust',
                ].join(' ')}
              >
                {c.title}
              </button>
            );
          }
        )}
      </div>

      <p className="mt-5 text-[0.95rem] text-rye/65" aria-live="polite">
        {activeNote} · {items.length}{' '}
        {plural(items.length, 'позиция', 'позиции', 'позиций')}
      </p>

      <LayoutGroup>
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {items.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} flip priority={i < 4} />
            ))}
          </AnimatePresence>
        </div>
      </LayoutGroup>
    </div>
  );
}
