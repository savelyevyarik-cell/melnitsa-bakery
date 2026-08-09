'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Один глобальный наблюдатель за скоростью скролла (px/с).
 * Three.js-сцены читают её из useFrame — так они не заводят
 * собственных слушателей scroll и не конфликтуют с Lenis.
 */

let velocity = 0;
let trigger: ScrollTrigger | null = null;
let refCount = 0;

export function subscribeScrollVelocity(): () => void {
  if (typeof window === 'undefined') return () => {};

  refCount += 1;
  if (!trigger) {
    gsap.registerPlugin(ScrollTrigger);
    trigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        velocity = self.getVelocity();
      },
      // когда скролл останавливается, onUpdate перестаёт вызываться —
      // гасим значение вручную
      onScrubComplete: () => {
        velocity = 0;
      },
    });
  }

  return () => {
    refCount -= 1;
    if (refCount <= 0 && trigger) {
      trigger.kill();
      trigger = null;
      velocity = 0;
    }
  };
}

/** Затухание: без него мельница крутится вечно после одного рывка. */
export function readScrollVelocity(decay = 0.9): number {
  const v = velocity;
  velocity *= decay;
  if (Math.abs(velocity) < 1) velocity = 0;
  return v;
}
