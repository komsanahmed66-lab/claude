'use client';

import type { ReactNode } from 'react';
import type { Locale } from '@/content';
import { localeOrder, locales } from '@/content/site';
import { useHeroPassed } from './useHeroPassed';

interface HeaderProps {
  locale: Locale;
  contactLabel: string;
  contactHref: string;
  /** The monogram, rendered on the server (next/image). */
  monogram: ReactNode;
}

export function Header({ locale, contactLabel, contactHref, monogram }: HeaderProps) {
  const solid = useHeroPassed();

  return (
    <header className="fixed inset-x-0 top-0 z-40" data-solid={solid || undefined}>
      {/* Deep green bar that fades in once the hero is behind us. */}
      <div
        aria-hidden
        className="absolute inset-0 border-b border-line bg-deep transition-opacity duration-700 ease-soft"
        style={{ opacity: solid ? 1 : 0 }}
      />
      <div className="header-row relative mx-auto flex h-(--header-h) max-w-[1440px] items-center justify-between">
        <a
          href="#top"
          aria-label="House Brace"
          tabIndex={solid ? undefined : -1}
          className="block w-10 shrink-0 transition-opacity duration-700 ease-soft md:w-14"
          style={{ opacity: solid ? 1 : 0, pointerEvents: solid ? 'auto' : 'none' }}
        >
          {monogram}
        </a>

        <nav className="header-nav flex items-center gap-4 md:gap-10" aria-label={locales[locale].name}>
          <ul className="flex items-center">
            {localeOrder.map((code, i) => {
              const info = locales[code];
              const current = code === locale;
              return (
                <li key={code} className="flex items-center">
                  {i > 0 && (
                    <span aria-hidden className="px-1 text-mute md:px-2">
                      ·
                    </span>
                  )}
                  <a
                    href={info.path}
                    hrefLang={code}
                    lang={code}
                    aria-current={current ? 'page' : undefined}
                    className={`block px-1 py-3 transition-colors duration-500 ${
                      code === 'ar' ? 'text-[17px] leading-none' : 'label latin'
                    } ${current ? 'text-white' : 'text-mute hover:text-white'}`}
                    style={
                      code === 'ar'
                        ? { fontFamily: "var(--font-amiri, 'Geeza Pro'), 'Noto Naskh Arabic', 'Times New Roman', serif" }
                        : undefined
                    }
                  >
                    {info.short}
                    <span className="sr-only"> {info.name}</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <a href={contactHref} target="_blank" rel="noopener noreferrer" className="label link-line whitespace-nowrap text-white">
            {contactLabel}
          </a>
        </nav>
      </div>
    </header>
  );
}
