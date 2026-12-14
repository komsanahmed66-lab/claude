import type { ReactNode } from 'react';
import '../globals.css';
import { motionScript } from '@/components/Reveal';
import { amiri, plexArabic } from '@/lib/fonts/arabic';
import { jost } from '@/lib/fonts/latin';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('ar');
export { viewport } from '@/lib/metadata';

export default function ArabicLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${amiri.variable} ${plexArabic.variable} ${jost.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
