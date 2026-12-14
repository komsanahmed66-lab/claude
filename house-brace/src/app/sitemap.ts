import type { MetadataRoute } from 'next';
import { localeOrder, locales, SITE_URL } from '@/content/site';

export const dynamic = 'force-static';

const url = (path: string) => (path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`);

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(localeOrder.map((c) => [c, url(locales[c].path)]));
  return localeOrder.map((c) => ({
    url: url(locales[c].path),
    changeFrequency: 'monthly',
    priority: c === 'en' ? 1 : 0.9,
    alternates: { languages },
  }));
}
