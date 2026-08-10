import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Manrope, JetBrains_Mono } from 'next/font/google';
import './globals.css';

import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { Cursor } from '@/components/Cursor';
import { Preloader } from '@/components/Preloader';
import { SmoothScroll } from '@/components/SmoothScroll';
import { TransitionProvider } from '@/components/Transition';
import { BUSINESS } from '@/lib/data';
import { bakeryJsonLd, INDEXABLE, SITE_URL } from '@/lib/seo';

/* Три роли, три разных шрифта. Кириллица подключена явно у каждого. */
const playfair = Playfair_Display({
  subsets: ['cyrillic', 'latin'],
  weight: ['400', '500', '600'],
  variable: '--font-playfair',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['cyrillic', 'latin'],
  weight: ['400', '500', '600'],
  variable: '--font-manrope',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['cyrillic', 'latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Мельница — деревенская пекарня в Вырице',
    template: '%s',
  },
  description:
    'Пекарня-кондитерская «Мельница» в Вырице: хлеб на живой закваске, пирожки, торты и пряники на заказ, кофе. Сиверское шоссе, 4.',
  applicationName: BUSINESS.name,
  authors: [{ name: BUSINESS.name }],
  keywords: [
    'пекарня Вырица',
    'хлеб на закваске',
    'торты на заказ Гатчинский район',
    'пряники с росписью',
    'Мельница пекарня',
  ],
  // Дочерние страницы своё robots не задают, поэтому наследуют это значение —
  // один флаг закрывает от индексации все шесть страниц сразу.
  robots: INDEXABLE
    ? { index: true, follow: true }
    : { index: false, follow: false, nocache: true },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#F7F3EC',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ru"
      className={`${playfair.variable} ${manrope.variable} ${jetbrains.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(bakeryJsonLd()) }}
        />
        <TransitionProvider>
          <Preloader />
          <SmoothScroll />
          <Cursor />
          <Nav />
          <main id="main">{children}</main>
          <Footer />
        </TransitionProvider>
      </body>
    </html>
  );
}
