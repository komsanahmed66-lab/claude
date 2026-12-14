'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from 'react';
import type { Dictionary, Locale } from '@/content';
import { localPath, pageRest, splitPath } from '@/content/routes';
import { localeOrder, locales } from '@/content/site';
import { lockScroll } from '@/lib/scroll';
import { CLOSE_MENU_EVENT } from './Curtain';
import { useHeroPassed } from './useHeroPassed';

export interface MenuLink {
  key: string;
  href: string;
  label: string;
  number: string;
  /** Desktop preview, rendered on the server; only mounted once the menu has been opened. */
  photo: ReactNode;
}

export interface ContactLink {
  href: string;
  text: string;
  external?: boolean;
}

interface HeaderProps {
  locale: Locale;
  nav: Dictionary['nav'];
  servicesLabel: string;
  contactLabel: string;
  whatsapp: string;
  pages: MenuLink[];
  services: MenuLink[];
  contact: ContactLink[];
  /** The monogram, rendered on the server (next/image). */
  monogram: ReactNode;
}

/** Pages whose opening screen has the 1px frame. */
const framedPages = ['', pageRest('services'), pageRest('journeys'), pageRest('contact')];

/** EN · ع · FR, each pointing at the same page in that language. */
function Languages({ locale, rest, className = '' }: { locale: Locale; rest: string; className?: string }) {
  return (
    <ul className={`flex items-center ${className}`}>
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
              href={localPath(code, rest)}
              hrefLang={code}
              lang={code}
              aria-current={current ? 'page' : undefined}
              className={`block px-1 py-3 transition-colors duration-500 ${
                code === 'ar' ? 'lang-ar text-[17px] leading-none' : 'label latin'
              } ${current ? 'text-white' : 'text-mute hover:text-white'}`}
            >
              {info.short}
              <span className="sr-only"> {info.name}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function Header(props: HeaderProps) {
  const { locale, nav, contactLabel, whatsapp, monogram } = props;
  const pathname = usePathname();
  const { rest } = splitPath(pathname);
  const isHome = rest === '';
  const passed = useHeroPassed();

  // The menu belongs to the page it was opened on: a new page closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const [armed, setArmed] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  const solid = passed && !open;
  // Pages that open on a framed screen hold the header inside the frame until it is behind us.
  const framed = framedPages.includes(rest) && !passed && !open;
  const showMark = !isHome || passed || open;

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    const page = document.getElementById('page');
    page?.setAttribute('inert', '');
    const close = () => setOpenOn(null);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        close();
        button.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener(CLOSE_MENU_EVENT, close);
    return () => {
      lockScroll(false);
      page?.removeAttribute('inert');
      window.removeEventListener('keydown', onKey);
      window.removeEventListener(CLOSE_MENU_EVENT, close);
    };
  }, [open]);

  const toggle = () => {
    setArmed(true);
    setOpenOn(open ? null : pathname);
  };

  return (
    <>
      <header className="site-header fixed inset-x-0 top-0 z-50" data-solid={solid || undefined} data-framed={framed || undefined}>
        {/* Deep green bar that fades in once the page's opening screen is behind us. */}
        <div
          aria-hidden
          className="absolute inset-0 border-b border-line bg-deep transition-opacity duration-700 ease-soft"
          style={{ opacity: solid ? 1 : 0 }}
        />
        <div className="header-row relative mx-auto flex h-(--header-h) max-w-[1440px] items-center justify-between">
          <Link
            href={localPath(locale, '')}
            aria-label="House Brace"
            tabIndex={showMark ? undefined : -1}
            className="block w-10 shrink-0 transition-opacity duration-700 ease-soft md:w-14"
            style={{ opacity: showMark ? 1 : 0, pointerEvents: showMark ? 'auto' : 'none' }}
          >
            {monogram}
          </Link>

          <div className="flex items-center gap-4 md:gap-10">
            <nav aria-label={locales[locale].name}>
              <Languages locale={locale} rest={rest} />
            </nav>
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="label link-line hidden whitespace-nowrap text-white lg:inline-block"
            >
              {contactLabel}
            </a>
            <button
              ref={button}
              type="button"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={toggle}
              className="menu-button label py-3 text-white"
            >
              <span className="swap" data-on={open || undefined}>
                <span>{nav.menu}</span>
                <span aria-hidden>{nav.close}</span>
              </span>
            </button>
          </div>
        </div>
      </header>

      <Menu {...props} open={open} armed={armed} rest={rest} pathname={pathname} />
    </>
  );
}

interface MenuProps extends HeaderProps {
  open: boolean;
  armed: boolean;
  rest: string;
  pathname: string;
}

function Menu({ locale, nav, servicesLabel, pages, services, contact, open, armed, rest, pathname }: MenuProps) {
  const current = pages.find((p) => p.href === pathname)?.key ?? services.find((s) => s.href === pathname)?.key;
  const [hovered, setHovered] = useState<string | null>(null);
  const preview = hovered ?? current ?? pages[0].key;
  const first = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (open) first.current?.focus({ preventScroll: true });
  }, [open]);

  const all = [...pages, ...services];

  return (
    <div
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label={nav.menu}
      className="menu fixed inset-0 z-45 overflow-y-auto bg-deep"
      data-open={open || undefined}
      data-lenis-prevent
    >
      <div className="wrap flex min-h-full flex-col pt-[calc(var(--header-h)+36px)] pb-8 md:pt-[calc(var(--header-h)+56px)] lg:grid lg:grid-cols-12 lg:gap-x-6 lg:pb-10">
        <nav aria-label={nav.menu} className="lg:col-span-7" onMouseLeave={() => setHovered(null)}>
          <ol>
            {pages.map((page, i) => (
              <li key={page.key} className="menu-item border-b border-line first:border-t" style={{ '--i': i } as CSSProperties}>
                <Link
                  ref={i === 0 ? first : undefined}
                  href={page.href}
                  aria-current={page.key === current ? 'page' : undefined}
                  onMouseEnter={() => setHovered(page.key)}
                  onFocus={() => setHovered(page.key)}
                  className="menu-link group flex items-baseline gap-5 py-3.5 md:gap-8 md:py-4"
                >
                  <span className="label w-7 shrink-0 text-mute">{page.number}</span>
                  <span className="w">
                    <span className="menu-title display block">{page.label}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>

          <div className="menu-fade mt-10 md:mt-12" style={{ '--i': pages.length } as CSSProperties}>
            <p className="label text-mute">{servicesLabel}</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-1 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
              {services.map((s) => (
                <li key={s.key}>
                  <Link
                    href={s.href}
                    aria-current={s.key === current ? 'page' : undefined}
                    onMouseEnter={() => setHovered(s.key)}
                    onFocus={() => setHovered(s.key)}
                    className="menu-sub block py-1.5 font-light text-white/70 transition-colors duration-500 hover:text-white aria-[current=page]:text-white"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Desktop: a portrait of whatever is hovered. */}
        <div aria-hidden className="menu-preview relative hidden lg:col-span-4 lg:col-start-9 lg:block">
          <div className="sticky top-[calc(var(--header-h)+56px)] aspect-[3/4] w-full overflow-hidden bg-[#0b1f18]">
            {armed &&
              all.map((item) => (
                <div key={item.key} className="menu-photo absolute inset-0" data-on={item.key === preview || undefined}>
                  {item.photo}
                </div>
              ))}
          </div>
        </div>

        <div
          className="menu-fade mt-14 flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-end md:justify-between lg:col-span-12 lg:mt-16"
          style={{ '--i': pages.length + 1 } as CSSProperties}
        >
          <ul dir="ltr" className="latin-display flex flex-col gap-1.5 text-[19px] leading-snug md:flex-row md:flex-wrap md:gap-x-8 md:text-[21px] rtl:items-end md:rtl:items-center">
            {contact.map((c) => (
              <li key={c.href}>
                <a
                  href={c.href}
                  className="link-line text-white/85 hover:text-white"
                  {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {c.text}
                </a>
              </li>
            ))}
          </ul>
          <Languages locale={locale} rest={rest} className="-mx-1" />
        </div>
      </div>
    </div>
  );
}
