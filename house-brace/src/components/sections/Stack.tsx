import Link from 'next/link';
import { dictionaries, type Locale, serviceIds } from '@/content';
import { serviceMedia } from '@/content/media';
import { serviceHref } from '@/content/routes';
import { d } from '@/lib/style';
import { Display } from '../Display';
import { Photo } from '../Photo';
import { Dotted } from '../Rich';

/**
 * The services page: one full-screen panel per service. Each panel holds
 * still at the top while the next slides up over it, like cards laid on a table.
 */
export function Stack({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  return (
    <div className="stack">
      {serviceIds.map((id, i) => {
        const s = t.services[id];
        const item = t.index.items[id];
        const light = i % 2 === 1;
        return (
          <article
            key={id}
            aria-labelledby={`stack-${id}`}
            className={`stack-panel ${light ? 'bg-paper text-deep' : 'bg-deep text-white'}`}
          >
            <Link
              href={serviceHref(locale, id)}
              tabIndex={-1}
              aria-hidden
              className={`stack-photo group relative block overflow-hidden ${light ? 'lg:order-2' : ''}`}
            >
              {/* The first panel shows under the page's opening screen: load it straight away. */}
              <Photo name={serviceMedia[id].photos[0]} alt="" priority={i === 0} sizes="(min-width: 1024px) 50vw, 100vw" />
            </Link>
            <div className="stack-text">
              <p data-reveal="fade" className={`label ${light ? 'text-mute-ink' : 'text-mute'}`}>
                {s.number}
              </p>
              <Display id={`stack-${id}`} text={s.title} className="t-panel mt-4 md:mt-8" delay={80} />
              <ul className={`mt-5 hidden font-light md:mt-8 md:block lg:space-y-1 ${light ? 'text-deep/75' : 'text-white/75'}`}>
                {s.lines.map((line, li) => (
                  <li key={line} data-reveal="fade" style={d(200 + li * 80)} className="lede">
                    <Dotted text={line} />
                  </li>
                ))}
              </ul>
              <p data-reveal="fade" className={`mt-4 font-light md:hidden ${light ? 'text-deep/75' : 'text-white/75'}`}>
                <Dotted text={s.lines.join(' · ')} />
              </p>
              <Link
                href={serviceHref(locale, id)}
                data-reveal="fade"
                style={d(320)}
                className="cta label mt-6 self-start md:mt-10"
                aria-label={`${t.nav.discover}: ${item.title}`}
              >
                {t.nav.discover}
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}
