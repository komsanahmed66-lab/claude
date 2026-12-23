import type { ReactNode } from 'react';
import '../globals.css';
import { Chrome } from '@/components/chrome/Chrome';
import { motionScript } from '@/components/chrome/Motion';
import { amiri, plexArabic } from '@/lib/fonts/arabic';
import { jost } from '@/lib/fonts/latin';
import { pageMetadata, structuredData } from '@/lib/metadata';

export const metadata = pageMetadata('ar');
export { viewport } from '@/lib/metadata';

export default function ArabicLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="ar"
      data-scroll-behavior="smooth"
      dir="rtl"
      className={`${amiri.variable} ${plexArabic.variable} ${jost.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData('ar') }} />
      </head>
      <body>
        <Chrome locale="ar">{children}</Chrome>
      </body>
    </html>
  );
}
