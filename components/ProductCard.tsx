'use client';

import Image from 'next/image';
import { forwardRef, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { formatPrice, type Product } from '@/lib/data';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Карточка товара с 3D-наклоном к курсору.
 *
 * Наклон намеренно слабый (±7°) и без scale: по чек-листу ui-ux-pro-max
 * hover не должен вызывать сдвиг лейаута. Ощущение «карточка выпрыгнула»
 * даётся тенью и подъёмом по Z, а не увеличением размера.
 */

const MAX_DEG = 7;

type ProductCardProps = {
  product: Product;
  priority?: boolean;
  index?: number;
  /** Включает FLIP-перестроение — нужно только в сетке меню с фильтром */
  flip?: boolean;
};

/**
 * forwardRef обязателен: AnimatePresence в режиме popLayout измеряет
 * уходящую карточку через ref. Без него React ругается
 * «Function components cannot be given refs», а exit-анимация ломается.
 * Внешний ref сливаем с внутренним, который нужен для расчёта наклона.
 */
export const ProductCard = forwardRef<HTMLElement, ProductCardProps>(function ProductCard(
  { product, priority = false, index = 0, flip = false },
  forwardedRef
) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const setRefs = (node: HTMLElement | null) => {
    (ref as React.MutableRefObject<HTMLElement | null>).current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 200, damping: 20 });
  const sy = useSpring(py, { stiffness: 200, damping: 20 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [MAX_DEG, -MAX_DEG]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-MAX_DEG, MAX_DEG]);

  const handleMove = (e: React.PointerEvent) => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };

  const reset = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <motion.article
      ref={setRefs}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      className="group relative"
      style={{ perspective: 1000 }}
      layout={flip ? 'position' : false}
      initial={{ opacity: 0, y: 26 }}
      // В сетке меню карточки появляются/исчезают по фильтру, поэтому там
      // animate + exit. В обычных секциях — вход по попаданию во вьюпорт.
      animate={flip ? { opacity: 1, y: 0 } : undefined}
      exit={flip ? { opacity: 0, y: -12 } : undefined}
      whileInView={flip ? undefined : { opacity: 1, y: 0 }}
      viewport={flip ? undefined : { once: true, amount: 0.25 }}
      transition={{
        duration: reduced ? 0 : 0.7,
        ease: [0.22, 1, 0.36, 1],
        delay: flip ? 0 : (index % 4) * 0.07,
      }}
      data-reveal
    >
      <motion.div
        style={reduced ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="flex h-full flex-col rounded-loaf bg-dough/45 p-3 shadow-crumb transition-shadow duration-enter ease-mill group-hover:shadow-bake"
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-crumb bg-dough">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.imageAlt ?? product.title}
              fill
              priority={priority}
              loading={priority ? undefined : 'lazy'}
              sizes="(max-width: 767px) 84vw, (max-width: 1023px) 44vw, 23vw"
              className="object-cover transition-transform duration-scene ease-mill group-hover:scale-[1.04]"
            />
          ) : (
            // Без фото — не «серый плейсхолдер», а типографская заглушка
            <div className="grid h-full w-full place-items-center bg-dough">
              <span className="font-display text-6xl leading-none text-crust/25" aria-hidden>
                {product.title.charAt(0)}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-2 px-2 pb-2 pt-5">
          <h3 className="font-display text-[1.35rem] leading-tight text-char">
            {product.title}
          </h3>
          <p className="text-[0.92rem] leading-relaxed text-rye/80">{product.composition}</p>
          <p className="price mt-auto pt-4 text-[1.6rem] text-crust">
            {formatPrice(product)}
          </p>
        </div>
      </motion.div>
    </motion.article>
  );
});
