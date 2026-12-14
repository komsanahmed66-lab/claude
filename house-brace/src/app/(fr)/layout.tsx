import type { ReactNode } from 'react';
import '../globals.css';
import { Chrome } from '@/components/chrome/Chrome';
import { motionScript } from '@/components/chrome/Motion';
import { bodoni, jost } from '@/lib/fonts/latin';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('fr');
export { viewport } from '@/lib/metadata';

export default function FrenchLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" data-scroll-behavior="smooth" dir="ltr" className={`${bodoni.variable} ${jost.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body>
        <Chrome locale="fr">{children}</Chrome>
      </body>
    </html>
  );
}
