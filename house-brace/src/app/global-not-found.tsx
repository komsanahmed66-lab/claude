import type { Metadata } from 'next';
import './globals.css';
import { Frame } from '@/components/Frame';
import { Photo } from '@/components/Photo';
import { jost } from '@/lib/fonts/latin';

export const metadata: Metadata = {
  title: 'House Brace',
};

// Unknown URLs: the framed wordmark, linking home. No extra copy.
export default function GlobalNotFound() {
  return (
    <html lang="en" dir="ltr" className={jost.variable}>
      <body>
        <main className="hero relative flex min-h-svh items-center justify-center px-10">
          <Frame />
          {/* "/" is under another root layout, so a full page load is the right navigation. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/" className="block w-[min(70vw,420px)]">
            <Photo name="house-brace-logo-white" alt="House Brace" sizes="(min-width: 768px) 420px, 70vw" priority />
          </a>
        </main>
      </body>
    </html>
  );
}
