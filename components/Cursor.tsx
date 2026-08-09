'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Курсор как часть дизайна: плотная точка идёт за мышью почти без задержки,
 * кольцо догоняет с инерцией. Над интерактивным элементом кольцо
 * раздувается, а если у элемента есть data-cursor — внутри проявляется подпись.
 *
 * Никакого React-стейта в цикле: всё через refs + rAF, иначе 60fps не удержать.
 * На тач-устройствах и при prefers-reduced-motion компонент не монтируется.
 */
export function Cursor() {
  const reduced = useReducedMotion();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (reduced) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    document.documentElement.classList.add('has-custom-cursor');

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let scale = 1;
    let targetScale = 1;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
    };

    const INTERACTIVE =
      'a, button, [role="button"], input, textarea, select, summary, [data-cursor]';

    const onOver = (e: Event) => {
      const el = (e.target as Element | null)?.closest?.(INTERACTIVE);
      if (!el) return;
      const text = el.getAttribute('data-cursor');
      targetScale = text ? 2.6 : 1.9;
      label.textContent = text ?? '';
      label.style.opacity = text ? '1' : '0';
    };

    const onOut = (e: Event) => {
      const el = (e.target as Element | null)?.closest?.(INTERACTIVE);
      if (!el) return;
      targetScale = 1;
      label.style.opacity = '0';
    };

    const onLeaveWindow = () => {
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    };
    const onEnterWindow = () => {
      dot.style.opacity = '1';
      ring.style.opacity = '1';
    };

    const loop = () => {
      // инерция кольца
      rx += (mx - rx) * 0.14;
      ry += (my - ry) * 0.14;
      scale += (targetScale - scale) * 0.12;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${scale})`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, true);
    document.addEventListener('pointerout', onOut, true);
    document.addEventListener('mouseleave', onLeaveWindow);
    document.addEventListener('mouseenter', onEnterWindow);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver, true);
      document.removeEventListener('pointerout', onOut, true);
      document.removeEventListener('mouseleave', onLeaveWindow);
      document.removeEventListener('mouseenter', onEnterWindow);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-cursor hidden md:block">
      <div
        ref={ringRef}
        className="absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border border-rye/45 backdrop-invert-[0.02] transition-opacity duration-micro"
      >
        <span
          ref={labelRef}
          className="label pointer-events-none select-none text-[0.36rem] text-rye opacity-0 transition-opacity duration-micro"
        />
      </div>
      <div
        ref={dotRef}
        className="absolute left-0 top-0 h-[6px] w-[6px] rounded-full bg-crust transition-opacity duration-micro"
      />
    </div>
  );
}
