import type { ReactNode } from 'react';
import '../globals.css';
import { Chrome } from '@/components/chrome/Chrome';
import { motionScript } from '@/components/chrome/Motion';
import { bodoni, jost } from '@/lib/fonts/latin';
import { pageMetadata, structuredData } from '@/lib/metadata';

export const metadata = pageMetadata('en');
export { viewport } from '@/lib/metadata';

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" dir="ltr" className={`${bodoni.variable} ${jost.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData('en') }} />
      </head>
      <body>
        <Chrome locale="en">{children}</Chrome>
      </body>
    </html>
  );
}
