import type { MetadataRoute } from 'next';
import { serviceIds } from '@/content';
import { serviceMedia } from '@/content/media';
import { localPath, pageKeys, pageRest } from '@/content/routes';
import { localeOrder, SITE_URL } from '@/content/site';

export const dynamic = 'force-static';

const url = (path: string) => (path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`);

/** Every page in every language, each listing its two translations. */
export default function sitemap(): MetadataRoute.Sitemap {
  const rests = [...pageKeys.map(pageRest), ...serviceIds.map((id) => `/services/${serviceMedia[id].slug}`)];
  return rests.flatMap((rest) => {
    const languages = Object.fromEntries(localeOrder.map((c) => [c, url(localPath(c, rest))]));
    return localeOrder.map((c) => ({
      url: url(localPath(c, rest)),
      changeFrequency: 'monthly' as const,
      priority: rest === '' ? (c === 'en' ? 1 : 0.9) : 0.7,
      alternates: { languages },
    }));
  });
}
