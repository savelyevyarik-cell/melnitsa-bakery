'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { BUSINESS, NAV_LINKS } from '@/lib/data';
import { DUR, EASE_MILL } from '@/lib/motion';
import { Logo } from './Logo';
import { Magnetic } from './Magnetic';
import { TransitionLink } from './Transition';

/**
 * Плавающая навигация: не прилипает к краю экрана, а висит с отступом —
 * так шапка читается как объект на фоне сцены, а не как «панель браузера».
 * После первого экрана подкладывается мучная вуаль, чтобы текст оставался
 * читаемым поверх фотографий.
 */
export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-cursor focus:rounded-crumb focus:bg-char focus:px-4 focus:py-2 focus:text-flour"
      >
        К основному содержанию
      </a>

      <header className="pointer-events-none fixed inset-x-0 top-0 z-nav px-[var(--gutter)] pt-4 md:pt-6">
        <nav
          aria-label="Основная навигация"
          className={[
            'pointer-events-auto mx-auto flex max-w-shell items-center justify-between gap-4 rounded-loaf px-4 py-3 text-rye transition-[background-color,box-shadow,backdrop-filter] duration-enter ease-mill md:px-6',
            scrolled
              ? 'bg-[var(--flour-veil)] shadow-proof backdrop-blur-md'
              : 'bg-transparent',
          ].join(' ')}
        >
          <TransitionLink
            href="/"
            className="text-rye transition-colors duration-micro hover:text-crust"
            aria-label="Мельница — на главную"
          >
            <Logo />
          </TransitionLink>

          {/* Десктоп */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.filter((l) => l.href !== '/').map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <TransitionLink
                    href={link.href}
                    className={[
                      'label relative block px-3 py-3 transition-colors duration-micro hover:text-crust',
                      active ? 'text-crust' : 'text-rye/75',
                    ].join(' ')}
                  >
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-3 bottom-1 h-px bg-crust"
                        transition={{ duration: DUR.enter, ease: EASE_MILL }}
                      />
                    )}
                  </TransitionLink>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <Magnetic className="hidden sm:inline-block">
              <a
                href={BUSINESS.phone.href}
                data-cursor="Позвонить"
                className="label inline-flex min-h-[44px] items-center rounded-full border border-rye/25 px-5 text-rye transition-colors duration-micro hover:border-crust hover:text-crust"
              >
                {BUSINESS.phone.display}
              </a>
            </Magnetic>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid h-11 w-11 place-items-center rounded-full border border-rye/25 text-rye transition-colors duration-micro hover:border-crust hover:text-crust lg:hidden"
            >
              <span className="sr-only">{open ? 'Закрыть меню' : 'Открыть меню'}</span>
              <span aria-hidden className="relative block h-3 w-5">
                <span
                  className="absolute left-0 top-0 block h-px w-full bg-current transition-transform duration-micro ease-mill"
                  style={{ transform: open ? 'translateY(6px) rotate(38deg)' : 'none' }}
                />
                <span
                  className="absolute bottom-0 left-0 block h-px w-full bg-current transition-transform duration-micro ease-mill"
                  style={{ transform: open ? 'translateY(-6px) rotate(-38deg)' : 'none' }}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Мобильное меню — переосмысленное, а не сжатая десктопная строка:
          огромная типографика списком, как оглавление книги */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-overlay bg-char px-[var(--gutter)] pb-12 pt-28 lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: DUR.enter, ease: EASE_MILL }}
          >
            <ul className="flex h-full flex-col justify-center gap-2">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.12 + i * 0.06, duration: DUR.enter, ease: EASE_MILL }}
                >
                  <TransitionLink
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-[clamp(2rem,11vw,3.5rem)] leading-[1.06] text-flour transition-colors duration-micro hover:text-wheat"
                  >
                    {link.label}
                  </TransitionLink>
                </motion.li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-2 border-t border-[var(--flour-line)] pt-6">
              <a href={BUSINESS.phone.href} className="price text-lg text-wheat">
                {BUSINESS.phone.display}
              </a>
              <p className="label text-dough/60">{BUSINESS.address.street}, {BUSINESS.address.locality}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
