import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';
import { NAV_LINKS } from '@/lib/data';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return NAV_LINKS.map((l) => ({
    url: `${SITE_URL}${l.href === '/' ? '' : l.href}`,
    lastModified: now,
    changeFrequency: l.href === '/' ? 'weekly' : 'monthly',
    priority: l.href === '/' ? 1 : 0.7,
  }));
}
