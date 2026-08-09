import type { Metadata } from 'next';
import { TransitionLink } from '@/components/Transition';
import { Magnetic } from '@/components/Magnetic';
import { BUSINESS, NAV_LINKS } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Страница не найдена — Мельница',
  robots: { index: false, follow: false },
};

/**
 * 404 в языке проекта: не «ошибка сервера», а «эту партию разобрали».
 * Тёмный экран, крупная антиква, дальше — живые ссылки, а не тупик.
 */
export default function NotFound() {
  return (
    <section className="on-char flex min-h-[100svh] items-center">
      <div className="shell py-[var(--space-section)]">
        <p className="label text-wheat">Ошибка 404</p>

        <h1 className="t-hero mt-8">
          Эту партию
          <br />
          <span className="italic text-wheat">уже разобрали</span>
        </h1>

        <p className="mt-8 max-w-lg text-[1.05rem] leading-relaxed text-dough/80">
          Страницы по этому адресу нет — возможно, ссылка устарела. Зато на
          витрине точно что-то есть: загляните в меню или позвоните и спросите,
          что сегодня вышло из печи.
        </p>

        <div className="mt-12 flex flex-wrap items-center gap-3">
          <Magnetic>
            <TransitionLink
              href="/"
              data-cursor="На главную"
              className="label inline-flex min-h-[52px] items-center rounded-full bg-dough px-8 text-char transition-colors duration-micro hover:bg-wheat"
            >
              На главную
            </TransitionLink>
          </Magnetic>
          <Magnetic>
            <a
              href={BUSINESS.phone.href}
              data-cursor="Позвонить"
              className="label inline-flex min-h-[52px] items-center rounded-full border border-[var(--flour-line)] px-8 text-dough transition-colors duration-micro hover:border-wheat hover:text-wheat"
            >
              {BUSINESS.phone.display}
            </a>
          </Magnetic>
        </div>

        <nav aria-label="Разделы сайта" className="mt-16 border-t border-[var(--flour-line)] pt-8">
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {NAV_LINKS.filter((l) => l.href !== '/').map((l) => (
              <li key={l.href}>
                <TransitionLink
                  href={l.href}
                  className="label text-dough/60 transition-colors duration-micro hover:text-wheat"
                >
                  {l.label}
                </TransitionLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
