import { serviceMedia } from './media';
import type { Locale, ServiceId } from './types';

/** The site's pages, in menu order. */
export const pageKeys = ['home', 'house', 'services', 'journeys', 'contact'] as const;
export type PageKey = (typeof pageKeys)[number];

const pageSegments: Record<PageKey, string> = {
  home: '',
  house: '/house',
  services: '/services',
  journeys: '/journeys',
  contact: '/contact',
};

const localePrefix = (locale: Locale) => (locale === 'en' ? '' : `/${locale}`);

/** A path in the given language: localPath('fr', '/services') → "/fr/services". */
export function localPath(locale: Locale, rest: string) {
  return localePrefix(locale) + rest || '/';
}

export function pageHref(locale: Locale, page: PageKey) {
  return localPath(locale, pageSegments[page]);
}

/** The path inside a language, without its prefix: "/ar/services" → "/services". */
export function pageRest(page: PageKey) {
  return pageSegments[page];
}

export function serviceHref(locale: Locale, id: ServiceId) {
  return localPath(locale, `/services/${serviceMedia[id].slug}`);
}

/** Splits a URL path into its language and the rest: "/ar/house" → { ar, "/house" }. */
export function splitPath(path: string): { locale: Locale; rest: string } {
  const m = path.match(/^\/(ar|fr)(?=\/|$)(.*)$/);
  if (m) return { locale: m[1] as Locale, rest: m[2] || '' };
  return { locale: 'en', rest: path === '/' ? '' : path.replace(/\/$/, '') };
}

/** The discovery meeting form on the contact page: /contact#discovery. */
export const discoveryAnchor = 'discovery';

export function discoveryHref(locale: Locale) {
  return `${pageHref(locale, 'contact')}#${discoveryAnchor}`;
}
