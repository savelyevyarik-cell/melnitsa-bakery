'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { EASE_MILL_CSS } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Переход между страницами без белой вспышки.
 *
 * Логика: по клику шторка цвета --dough приезжает снизу и закрывает экран,
 * только потом дёргаем router.push. Новая страница отрисовывается ПОД шторкой,
 * и когда pathname изменился — шторка уезжает вверх. Браузер белый фон
 * не показывает ни в один момент.
 */

const COVER_MS = 520;
const REVEAL_MS = 760;

type Ctx = { navigate: (href: string) => void };
const TransitionCtx = createContext<Ctx>({ navigate: () => {} });

export function useTransitionNav() {
  return useContext(TransitionCtx);
}

type Phase = 'idle' | 'covering' | 'revealing';

export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<Phase>('idle');
  const pending = useRef<string | null>(null);
  const lastPath = useRef(pathname);

  const navigate = useCallback(
    (href: string) => {
      if (href === pathname) return;
      if (reduced) {
        router.push(href);
        return;
      }
      pending.current = href;
      setPhase('covering');
    },
    [pathname, reduced, router]
  );

  // Шторка закрылась — переходим
  useEffect(() => {
    if (phase !== 'covering') return;
    const id = window.setTimeout(() => {
      if (pending.current) router.push(pending.current);
    }, COVER_MS);
    return () => window.clearTimeout(id);
  }, [phase, router]);

  // Маршрут сменился — открываем
  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    pending.current = null;
    if (phase === 'covering') setPhase('revealing');
  }, [pathname, phase]);

  useEffect(() => {
    if (phase !== 'revealing') return;
    const id = window.setTimeout(() => setPhase('idle'), REVEAL_MS);
    return () => window.clearTimeout(id);
  }, [phase]);

  // Позиция шторки: снизу → закрыто → вверх
  const translate =
    phase === 'covering' ? '0%' : phase === 'revealing' ? '-100%' : '100%';
  const duration = phase === 'covering' ? COVER_MS : REVEAL_MS;

  return (
    <TransitionCtx.Provider value={{ navigate }}>
      {children}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-overlay"
        style={{ visibility: phase === 'idle' ? 'hidden' : 'visible' }}
      >
        <div
          className="grid h-full w-full place-items-center bg-dough"
          style={{
            transform: `translate3d(0, ${translate}, 0)`,
            transition: `transform ${duration}ms ${EASE_MILL_CSS}`,
          }}
        >
          <span className="label text-rye/70">Мельница</span>
        </div>
      </div>
    </TransitionCtx.Provider>
  );
}

type TransitionLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  'aria-label'?: string;
  'data-cursor'?: string;
  onClick?: () => void;
};

/** Ссылка, которая уходит через шторку. Внешние ссылки не трогает. */
export function TransitionLink({
  href,
  children,
  className,
  onClick,
  ...rest
}: TransitionLinkProps) {
  const { navigate } = useTransitionNav();
  const external = /^(https?:|tel:|mailto:)/.test(href);

  if (external) {
    return (
      <a
        href={href}
        className={className}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noreferrer noopener' : undefined}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={className}
      onClick={(e) => {
        // Ctrl/Cmd-клик и средняя кнопка — отдаём браузеру
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        onClick?.();
        navigate(href);
      }}
      {...rest}
    >
      {children}
    </Link>
  );
}
