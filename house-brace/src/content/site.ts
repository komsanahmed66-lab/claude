import type { Locale } from './types';

export const SITE_URL = 'https://housebrace.com';

export const contact = {
  email: 'concierge@housebrace.com',
  instagram: { handle: '@housebrace', url: 'https://instagram.com/housebrace' },
  whatsapp: [
    { display: '+20 101 923 2727', number: '201019232727' },
    { display: '+20 101 120 2164', number: '201011202164' },
  ],
} as const;

/** The number every WhatsApp call to action on the page opens. */
export const primaryWhatsApp = contact.whatsapp[0].number;

export function whatsappUrl(number: string, text?: string) {
  const base = `https://wa.me/${number}`;
  if (!text) return base;
  return `${base}?text=${encodeURIComponent(text).replace(/'/g, '%27')}`;
}

export interface LocaleInfo {
  code: Locale;
  path: '/' | '/ar' | '/fr';
  dir: 'ltr' | 'rtl';
  /** Open Graph locale */
  ogLocale: string;
  /** What the language switcher shows */
  short: string;
  /** Accessible name in the language itself */
  name: string;
}

export const locales: Record<Locale, LocaleInfo> = {
  en: { code: 'en', path: '/', dir: 'ltr', ogLocale: 'en_US', short: 'EN', name: 'English' },
  ar: { code: 'ar', path: '/ar', dir: 'rtl', ogLocale: 'ar_AR', short: 'ع', name: 'العربية' },
  fr: { code: 'fr', path: '/fr', dir: 'ltr', ogLocale: 'fr_FR', short: 'FR', name: 'Français' },
};

export const localeOrder: Locale[] = ['en', 'ar', 'fr'];
