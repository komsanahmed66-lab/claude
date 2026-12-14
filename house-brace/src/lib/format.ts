import type { Locale } from '@/content';

/** Two-digit numbers in the page's numerals: "01", or "٠١" in Arabic. */
export function pad(n: number, locale: Locale) {
  const s = String(n).padStart(2, '0');
  return locale === 'ar' ? s.replace(/\d/g, (c) => '٠١٢٣٤٥٦٧٨٩'[+c]) : s;
}
