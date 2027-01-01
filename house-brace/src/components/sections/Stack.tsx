import Link from 'next/link';
import { dictionaries, type Locale, serviceIds } from '@/content';
import { serviceMedia } from '@/content/media';
import { serviceHref } from '@/content/routes';
import { d } from '@/lib/style';
import { Display } from '../Display';
import { Photo } from '../Photo';
import { Dotted } from '../Rich';

/**
 * The services page: one card per service, each holding still under the
 * header while the next slides up over it. On phones and tablets the words
 * sit on the photo (see .deck-card); on wide screens each card fills the
 * screen, photo on one side and words on the other, alternating green and paper.
 */
export function Stack({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  return (
    <div className="stack bg-deep">
      {serviceIds.map((id, i) => {
        const s = t.services[id];
        const item = t.index.items[id];
        const light = i % 2 === 1;
        return (
          <article
            key={id}
            aria-labelledby={`stack-${id}`}
            className={`stack-panel deck-card bg-deep text-white ${light ? 'lg:bg-paper lg:text-deep' : ''}`}
          >
            <Link
              href={serviceHref(locale, id)}
              tabIndex={-1}
              aria-hidden
              className={`stack-photo deck-photo group block overflow-hidden ${light ? 'lg:order-2' : ''}`}
            >
              {/* The first card shows under the page's opening screen: load it straight away. */}
              <Photo name={serviceMedia[id].photos[0]} alt="" priority={i === 0} sizes="(min-width: 1024px) 50vw, 100vw" />
            </Link>
            <div className="stack-text deck-text">
              <p data-reveal="fade" className={`label deck-num text-mute ${light ? 'lg:text-mute-ink' : ''}`}>
                {s.number}
              </p>
              <Display id={`stack-${id}`} text={s.title} className="t-panel mt-4 md:mt-8" delay={80} />
              <ul className={`mt-5 hidden font-light text-white/75 md:mt-8 md:block lg:space-y-1 ${light ? 'lg:text-deep/75' : ''}`}>
                {s.lines.map((line, li) => (
                  <li key={line} data-reveal="fade" style={d(200 + li * 80)} className="lede">
                    <Dotted text={line} />
                  </li>
                ))}
              </ul>
              <p data-reveal="fade" className="deck-lines mt-4 md:hidden">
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
