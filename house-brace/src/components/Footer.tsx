import Link from 'next/link';
import { dictionaries, type Locale } from '@/content';
import { pageHref, pageKeys } from '@/content/routes';
import { contact } from '@/content/site';
import { Closing } from './sections/Closing';

/** The end of every page: the contact section, then a quiet line of links. */
export function Footer({ locale, closing = true }: { locale: Locale; closing?: boolean }) {
  const t = dictionaries[locale];
  return (
    <footer>
      {closing && <Closing d={t} locale={locale} />}
      <div className="border-t border-line">
        <div className="wrap flex flex-col gap-8 py-12 md:py-14 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label={t.nav.menu}>
            <ul className="flex flex-wrap gap-x-7 gap-y-2 md:gap-x-10">
              {pageKeys.map((key) => (
                <li key={key}>
                  <Link href={pageHref(locale, key)} className="label link-line text-white/70 hover:text-white">
                    {key === 'contact' ? t.closing.heading : t.nav[key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div dir="ltr" className="flex flex-wrap items-center gap-x-8 gap-y-3 rtl:justify-end">
            <a
              href={contact.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="label latin link-line text-white/70 hover:text-white"
            >
              {contact.instagram.handle}
            </a>
            <p className="label latin whitespace-nowrap text-mute">© {new Date().getFullYear()} House Brace</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
