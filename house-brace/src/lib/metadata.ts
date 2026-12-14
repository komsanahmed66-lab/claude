import type { Metadata, Viewport } from 'next';
import { dictionaries, type Locale } from '@/content';
import { localPath } from '@/content/routes';
import { localeOrder, locales, SITE_URL } from '@/content/site';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#04130E',
};

/** "House Brace" (هاوس بريس in Arabic), from the home page title. */
export function brandName(locale: Locale) {
  return dictionaries[locale].meta.title.split(' — ')[0];
}

interface PageMeta {
  /** Path inside the language, e.g. "/services/yachts"; "" for the home page. */
  rest?: string;
  /** Page name; the brand is added after it. Omit for the home page. */
  title?: string;
  description?: string;
}

export function pageMetadata(locale: Locale, page: PageMeta = {}): Metadata {
  const d = dictionaries[locale];
  const info = locales[locale];
  const rest = page.rest ?? '';
  const path = localPath(locale, rest);
  const title = page.title ? `${page.title} — ${brandName(locale)}` : d.meta.title;
  const description = page.description ?? d.meta.description;
  const og = { url: '/og-image.jpg', width: 1200, height: 630, alt: 'House Brace' };

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    applicationName: 'House Brace',
    alternates: {
      canonical: path,
      languages: {
        en: localPath('en', rest),
        ar: localPath('ar', rest),
        fr: localPath('fr', rest),
        'x-default': localPath('en', rest),
      },
    },
    openGraph: {
      type: 'website',
      siteName: 'House Brace',
      url: path,
      title,
      description,
      locale: info.ogLocale,
      alternateLocale: localeOrder.filter((c) => c !== locale).map((c) => locales[c].ogLocale),
      images: [og],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [og.url],
    },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
        { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
        { url: '/icon-512.png', type: 'image/png', sizes: '512x512' },
      ],
      apple: { url: '/apple-touch-icon.png', sizes: '180x180' },
    },
    formatDetection: { telephone: false, email: false, address: false },
  };
}
