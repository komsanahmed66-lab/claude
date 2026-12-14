import type { ReactNode } from 'react';
import '../globals.css';
import { motionScript } from '@/components/Reveal';
import { bodoni, jost } from '@/lib/fonts/latin';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('en');
export { viewport } from '@/lib/metadata';

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${bodoni.variable} ${jost.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
