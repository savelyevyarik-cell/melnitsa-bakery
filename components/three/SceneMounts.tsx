'use client';

import dynamic from 'next/dynamic';
import { useRef, type MutableRefObject } from 'react';
import { useInViewport } from '@/hooks/useInViewport';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Точки монтирования three.js.
 *
 * Правила, общие для всех трёх сцен:
 *  · только динамический импорт с ssr: false — WebGL на сервере не существует;
 *  · за пределами вьюпорта frameloop="demand", GPU отдыхает;
 *  · при prefers-reduced-motion Canvas не грузится вообще — вместо него
 *    статичный вектор того же силуэта. Пользователь видит ту же картинку,
 *    просто без движения, и ~450 КБ three.js не качаются впустую.
 */

const MillScene = dynamic(() => import('./MillScene'), { ssr: false });
const LoafScene = dynamic(() => import('./LoafScene'), { ssr: false });
const GrainScene = dynamic(() => import('./GrainScene'), { ssr: false });

/* ---------------- Статичные дублёры ---------------- */

function StaticMill() {
  return (
    <div className="grid h-full w-full place-items-center bg-flour">
      <svg viewBox="0 0 100 100" className="h-1/2 w-1/2 max-h-[22rem] max-w-[22rem]" aria-hidden>
        <g stroke="var(--rye)" strokeWidth="1.6" strokeLinecap="round" opacity="0.5">
          <path d="M22 10 L78 62" />
          <path d="M78 10 L22 62" />
        </g>
        <path
          d="M40 40 C 38 54, 34 66, 30 76 L70 76 C 66 66, 62 54, 60 40 Z"
          fill="var(--dough)"
          stroke="var(--rye)"
          strokeWidth="2"
        />
        <path d="M26 76 L74 76 L71 84 L29 84 Z" fill="var(--rye)" />
        <path d="M50 32 l10 8 h-20 z" fill="var(--crust)" />
        <rect x="46" y="56" width="8" height="16" fill="var(--char)" />
      </svg>
    </div>
  );
}

function StaticLoaf() {
  return (
    <div className="grid h-full w-full place-items-center">
      <svg viewBox="0 0 120 80" className="h-auto w-2/3 max-w-[18rem]" aria-hidden>
        <ellipse cx="60" cy="46" rx="52" ry="28" fill="var(--crust)" />
        <ellipse cx="60" cy="36" rx="48" ry="22" fill="var(--rye)" />
        {[38, 60, 82].map((x) => (
          <rect key={x} x={x - 3} y="22" width="6" height="16" rx="3" fill="var(--dough)" transform={`rotate(-18 ${x} 30)`} />
        ))}
      </svg>
    </div>
  );
}

function StaticGrain() {
  return (
    <div className="grid h-full w-full place-items-center">
      <svg viewBox="0 0 40 80" className="h-2/3 w-auto" aria-hidden>
        <ellipse cx="20" cy="46" rx="13" ry="24" fill="var(--wheat)" />
        <path d="M20 24 v44" stroke="var(--rye)" strokeWidth="2" />
        <path d="M20 22 l0 -14" stroke="var(--crust)" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/* ---------------- Обёртки ---------------- */

export function MillCanvas() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInViewport(ref, '300px');
  const reduced = useReducedMotion();

  return (
    <div ref={ref} className="absolute inset-0">
      {reduced ? <StaticMill /> : <MillScene active={inView} />}
    </div>
  );
}

export function LoafCanvas({ progressRef }: { progressRef: MutableRefObject<number> }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInViewport(ref, '200px');
  const reduced = useReducedMotion();

  return (
    <div ref={ref} className="h-full w-full">
      {reduced ? <StaticLoaf /> : <LoafScene progressRef={progressRef} active={inView} />}
    </div>
  );
}

export function GrainCanvas() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInViewport(ref, '150px');
  const reduced = useReducedMotion();

  return (
    <div ref={ref} className="h-full w-full">
      {reduced ? <StaticGrain /> : <GrainScene active={inView} />}
    </div>
  );
}
