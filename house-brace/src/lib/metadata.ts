import type { Metadata, Viewport } from 'next';
import { dictionaries, type Locale } from '@/content';
import { localPath } from '@/content/routes';
import { contact, localeOrder, locales, SITE_URL } from '@/content/site';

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

/**
 * Business details for search engines (schema.org JSON-LD), from the site's
 * contacts and the language's own description. No address: there is none in
 * the copy yet.
 */
export function structuredData(locale: Locale) {
  const org = `${SITE_URL}/#organization`;
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': org,
        name: 'House Brace',
        alternateName: brandName('ar'),
        url: SITE_URL,
        logo: `${SITE_URL}/icon-512.png`,
        image: `${SITE_URL}/og-image.jpg`,
        description: dictionaries[locale].meta.description,
        email: contact.email,
        telephone: `+${contact.phone.number}`,
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: `+${contact.phone.number}`,
          contactType: 'customer service',
          areaServed: 'EG',
        },
        areaServed: { '@type': 'Country', name: 'Egypt' },
        founder: dictionaries.en.founders.people.map((p) => ({ '@type': 'Person', name: p.name })),
        sameAs: [contact.instagram.url],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'House Brace',
        alternateName: brandName('ar'),
        inLanguage: locale,
        publisher: { '@id': org },
      },
    ],
  };
  // "<" escaped so the JSON can never close its <script> tag.
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
