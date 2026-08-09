'use client';

import { motion } from 'framer-motion';
import type { ElementType, ReactNode } from 'react';
import { DUR, EASE_MILL, LETTER_STAGGER, LINE_STAGGER } from '@/lib/motion';

/**
 * Три способа входа контента — по спеке моушна.
 * Все помечены data-reveal, чтобы CSS-правило prefers-reduced-motion
 * гарантированно вернуло им видимое состояние.
 */

/** 1. Текст: маска снизу, построчно. */
export function RevealLines({
  lines,
  as: Tag = 'h2',
  className,
  delay = 0,
  id,
}: {
  lines: string[];
  as?: ElementType;
  className?: string;
  delay?: number;
  id?: string;
}) {
  return (
    <Tag className={className} id={id} data-reveal>
      {lines.map((line, i) => (
        <span key={line + i} className="line-mask">
          <motion.span
            className="block"
            initial={{ y: '105%' }}
            whileInView={{ y: '0%' }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              duration: DUR.scene,
              ease: EASE_MILL,
              delay: delay + i * LINE_STAGGER,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** 2. Заголовок hero: буквы вылетают снизу с шагом 40 мс. */
export function RevealLetters({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const words = text.split(' ');
  let index = 0;

  return (
    <span className={className} data-reveal aria-label={text}>
      {words.map((word, wi) => (
        <span key={word + wi} className="inline-block whitespace-nowrap">
          {Array.from(word).map((char, ci) => {
            const i = index++;
            return (
              <span key={ci} className="line-mask inline-block align-bottom">
                <motion.span
                  aria-hidden
                  className="inline-block"
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{
                    duration: DUR.scene,
                    ease: EASE_MILL,
                    delay: delay + i * LETTER_STAGGER,
                  }}
                >
                  {char}
                </motion.span>
              </span>
            );
          })}
          {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}

/** 3. Изображение / блок: раскрытие по clip-path снизу. */
export function RevealClip({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      data-reveal
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: DUR.scene, ease: EASE_MILL, delay }}
    >
      {children}
    </motion.div>
  );
}

/** 4. Линия: рисуется по длине. */
export function RevealRule({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.div
      className={['rule', className].filter(Boolean).join(' ')}
      data-reveal
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: DUR.enter, ease: EASE_MILL, delay }}
    />
  );
}

/** Общий мягкий вход для мелких блоков. */
export function RevealUp({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      data-reveal
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: DUR.enter, ease: EASE_MILL, delay }}
    >
      {children}
    </motion.div>
  );
}
