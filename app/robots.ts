import type { MetadataRoute } from 'next';
import { INDEXABLE, SITE_URL } from '@/lib/seo';

/**
 * Важная тонкость: когда индексация запрещена, здесь всё равно НЕ ставится
 * Disallow. Запрет обхода в robots.txt не даёт краулеру дойти до страницы и
 * увидеть <meta name="robots" content="noindex">, и уже попавший в индекс URL
 * может там и остаться. Поэтому обход разрешаем, а решение принимает noindex
 * из метаданных — это единственный сигнал, который реально выкидывает
 * страницу из выдачи. Sitemap при этом не публикуем: приглашать краулера
 * туда, что мы запрещаем индексировать, смысла нет.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    ...(INDEXABLE ? { sitemap: `${SITE_URL}/sitemap.xml` } : {}),
  };
}
