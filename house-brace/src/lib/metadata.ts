import type { Metadata, Viewport } from 'next';
import { dictionaries, type Locale } from '@/content';
import { localeOrder, locales, SITE_URL } from '@/content/site';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#04130E',
};

export function pageMetadata(locale: Locale): Metadata {
  const d = dictionaries[locale];
  const info = locales[locale];
  const og = { url: '/og-image.jpg', width: 1200, height: 630, alt: 'House Brace' };

  return {
    metadataBase: new URL(SITE_URL),
    title: d.meta.title,
    description: d.meta.description,
    applicationName: 'House Brace',
    alternates: {
      canonical: info.path,
      languages: {
        en: locales.en.path,
        ar: locales.ar.path,
        fr: locales.fr.path,
        'x-default': locales.en.path,
      },
    },
    openGraph: {
      type: 'website',
      siteName: 'House Brace',
      url: info.path,
      title: d.meta.title,
      description: d.meta.description,
      locale: info.ogLocale,
      alternateLocale: localeOrder.filter((c) => c !== locale).map((c) => locales[c].ogLocale),
      images: [og],
    },
    twitter: {
      card: 'summary_large_image',
      title: d.meta.title,
      description: d.meta.description,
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
