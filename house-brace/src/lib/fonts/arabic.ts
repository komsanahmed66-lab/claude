import { Amiri, IBM_Plex_Sans_Arabic } from 'next/font/google';

// Arabic headings. Not preloaded: first used below the fold.
export const amiri = Amiri({
  subsets: ['arabic'],
  weight: '400',
  display: 'swap',
  preload: false,
  variable: '--font-amiri',
});

// Arabic labels and body. Not preloaded either: Turbopack shares one font
// manifest across the three root layouts, so a preload here would also be
// sent with the English and French pages.
export const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['300', '400', '500'],
  display: 'swap',
  preload: false,
  variable: '--font-plex-arabic',
});
