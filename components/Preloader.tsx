'use client';

import { useEffect, useRef, useState } from 'react';
import { EASE_MILL_CSS } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Прелоадер: силуэт мельницы заливается снизу вверх 0 → 100 %,
 * после чего вся плашка уезжает вверх. Показывается один раз за сессию —
 * повторно ловить его при переходах по сайту незачем.
 */

const SESSION_KEY = 'melnitsa:preloaded';
const MILL_SILHOUETTE =
  'M40 40 C 38 54, 34 66, 30 76 L26 76 L74 76 L70 76 C 66 66, 62 54, 60 40 Z M26 76 L74 76 L71 83 L29 83 Z';

export function Preloader() {
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(true);
  const rafRef = useRef(0);
  const finishedRef = useRef(false);

  useEffect(() => {
    setMounted(true);
    const seen = sessionStorage.getItem(SESSION_KEY);
    if (seen || reduced) return;

    setGone(false);
    document.body.style.overflow = 'hidden';

    const start = performance.now();
    const DURATION = 1500;

    const finish = () => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      cancelAnimationFrame(rafRef.current);
      sessionStorage.setItem(SESSION_KEY, '1');
      setProgress(100);
      setLeaving(true);
      window.setTimeout(() => {
        setGone(true);
        document.body.style.overflow = '';
      }, 900);
    };

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      // мягкий вход-выход, чтобы заливка не выглядела линейным прогрессбаром
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) rafRef.current = requestAnimationFrame(tick);
      else finish();
    };
    rafRef.current = requestAnimationFrame(tick);

    // Страховка. rAF замирает в фоновой вкладке и в средах без композитинга:
    // если прелоадер докрутить некому, он обязан уйти сам, а не запереть сайт
    // с overflow: hidden на body.
    const guard = window.setTimeout(finish, DURATION + 1200);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.clearTimeout(guard);
      document.body.style.overflow = '';
    };
  }, [reduced]);

  if (!mounted || gone) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Загрузка ${progress}%`}
      className="fixed inset-0 z-overlay grid place-items-center bg-flour"
      style={{
        transform: leaving ? 'translate3d(0,-100%,0)' : 'none',
        transition: `transform 900ms ${EASE_MILL_CSS}`,
      }}
    >
      <div className="flex flex-col items-center gap-6">
        <svg viewBox="0 0 100 100" className="h-28 w-28" aria-hidden>
          <defs>
            <clipPath id="mill-fill">
              {/* заливка ползёт снизу вверх */}
              <rect x="0" y={100 - progress} width="100" height={progress} />
            </clipPath>
          </defs>
          {/* контур */}
          <path
            d={MILL_SILHOUETTE}
            fill="none"
            stroke="var(--rye)"
            strokeWidth="2.4"
            strokeLinejoin="round"
            opacity="0.35"
          />
          {/* заполнение */}
          <g clipPath="url(#mill-fill)">
            <path d={MILL_SILHOUETTE} fill="var(--crust)" />
          </g>
          {/* крылья появляются к концу */}
          <g
            stroke="var(--rye)"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity={progress / 140}
          >
            <path d="M22 12 L78 64" />
            <path d="M78 12 L22 64" />
          </g>
        </svg>

        <span className="price text-[0.9rem] tabular-nums text-rye">
          {String(progress).padStart(3, '0')}
        </span>
        <span className="label text-rye/55">Мелем · месим · печём</span>
      </div>
    </div>
  );
}
