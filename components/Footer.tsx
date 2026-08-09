import { BUSINESS, NAV_LINKS } from '@/lib/data';
import { Logo } from './Logo';
import { TransitionLink } from './Transition';

export function Footer() {
  return (
    <footer className="on-char">
      <div className="shell grid gap-12 py-20 md:grid-cols-[1.2fr_1fr_1fr] md:py-24">
        <div>
          <div className="text-dough">
            <Logo />
          </div>
          <p className="mt-6 max-w-sm text-dough/70">
            Деревенская пекарня полного цикла в Вырице. Хлеб на живой закваске,
            пирожки партиями весь день, торты и пряники под заказ.
          </p>
        </div>

        <nav aria-label="Разделы сайта">
          <p className="label text-dough/45">Разделы</p>
          <ul className="mt-5 space-y-2">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <TransitionLink
                  href={l.href}
                  className="text-dough/85 transition-colors duration-micro hover:text-wheat"
                >
                  {l.label}
                </TransitionLink>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="label text-dough/45">Контакты</p>
          <address className="mt-5 space-y-3 not-italic">
            <a
              href={BUSINESS.phone.href}
              data-cursor="Позвонить"
              className="price block text-xl text-wheat transition-opacity duration-micro hover:opacity-80"
            >
              {BUSINESS.phone.display}
            </a>
            <p className="text-dough/80">{BUSINESS.address.full}</p>
            <p className="text-dough/55">
              Остановка «{BUSINESS.transit.stop}» — {BUSINESS.transit.distance}
            </p>
          </address>
        </div>
      </div>

      <div className="shell flex flex-col gap-3 border-t border-[var(--flour-line)] py-7 md:flex-row md:items-center md:justify-between">
        <p className="label text-dough/40">
          © {new Date().getFullYear()} {BUSINESS.shortName} · {BUSINESS.site}
        </p>
        <p className="label text-dough/40">
          Рейтинг {BUSINESS.rating.value.toLocaleString('ru-RU', { minimumFractionDigits: 1 })} ·{' '}
          {BUSINESS.rating.votes} оценок
        </p>
      </div>
    </footer>
  );
}
