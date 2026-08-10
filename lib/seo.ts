import type { Metadata } from 'next';
import { BUSINESS } from './data';

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ?? BUSINESS.siteHref;

/**
 * Индексация выключена по умолчанию и включается ровно одной переменной:
 * NEXT_PUBLIC_ALLOW_INDEXING=true.
 *
 * Почему так: на сайте настоящее название пекарни, её адрес, телефон и отзывы
 * с именами реальных людей, а часть цен считана с ценников на фото и не
 * подтверждена. Пока это портфолийный концепт без согласия заказчика,
 * в поиске ему делать нечего — клиент пекарни не должен находить его вместо
 * настоящих контактов и отправлять заявку в форму, которая ничего не отправляет.
 */
export const INDEXABLE = process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true';

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
};

/** Единая фабрика метаданных: одинаковый OG на всех шести страницах. */
export function pageMeta({
  title,
  description,
  path,
  image = '/images/karavai-oven.webp',
  imageAlt = 'Свадебный каравай выезжает из печи пекарни «Мельница»',
}: PageMetaInput): Metadata {
  const url = `${SITE_URL}${path}`;
  const fullTitle = path === '/' ? title : `${title} — ${BUSINESS.shortName}`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'ru_RU',
      siteName: BUSINESS.name,
      url,
      title: fullTitle,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

/**
 * JSON-LD Bakery. Все поля — из реальных данных заказчика.
 * openingHours намеренно отсутствует: график не был предоставлен,
 * а выдумывать его в разметке для поисковика нельзя.
 */
export function bakeryJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Bakery',
    '@id': `${SITE_URL}/#bakery`,
    name: BUSINESS.name,
    alternateName: BUSINESS.shortName,
    description:
      'Деревенская пекарня полного цикла в Вырице: ремесленный хлеб на закваске, пирожки, торты и десерты на заказ, пряники с росписью, кофе.',
    url: SITE_URL,
    telephone: BUSINESS.phone.raw,
    image: `${SITE_URL}/images/baker-rye.webp`,
    priceRange: '₽',
    servesCuisine: 'Выпечка',
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.address.street,
      addressLocality: BUSINESS.address.locality,
      addressRegion: BUSINESS.address.regionName,
      addressCountry: BUSINESS.address.country,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: BUSINESS.rating.value,
      ratingCount: BUSINESS.rating.votes,
      reviewCount: BUSINESS.rating.reviews,
      bestRating: 5,
      worstRating: 1,
    },
    publicAccess: true,
  };
}
