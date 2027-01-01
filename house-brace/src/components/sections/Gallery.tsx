import Link from 'next/link';
import type { CSSProperties } from 'react';
import { dictionaries, type Locale, serviceIds } from '@/content';
import { serviceMedia } from '@/content/media';
import { pageHref, serviceHref } from '@/content/routes';
import { d } from '@/lib/style';
import { Display } from '../Display';
import { Photo } from '../Photo';
import { Dotted } from '../Rich';

/**
 * The eight services. On phones and tablets they are photo cards laid one
 * over the other as the page scrolls (see .deck-card). On wide screens the
 * section holds still while scrolling carries the row of portraits sideways;
 * with reduced motion they sit in a grid.
 */
export function Gallery({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  return (
    <section className="gallery bg-deep" aria-labelledby="gallery-title" style={{ '--count': serviceIds.length } as CSSProperties}>
      <div className="gallery-pin">
        <div className="gallery-track">
          <div className="gallery-intro">
            <p data-reveal="fade" className="label text-mute">
              {t.index.eyebrow}
            </p>
            <Display id="gallery-title" text={t.index.heading} className="t-xl mt-8 md:mt-10" delay={120} />
            <span data-reveal="line" aria-hidden className="rule mt-10 md:mt-12" style={d(600)} />
            <Link href={pageHref(locale, 'services')} data-reveal="fade" style={d(700)} className="cta label mt-10 self-start text-white md:mt-12">
              {t.nav.services}
            </Link>
          </div>

          <div className="gallery-row">
            {serviceIds.map((id) => {
              const item = t.index.items[id];
              return (
                <Link key={id} href={serviceHref(locale, id)} className="gallery-card deck-card group">
                  <span className="gallery-photo deck-photo ph block">
                    <Photo name={serviceMedia[id].photos[0]} alt={item.title} sizes="(min-width: 1024px) 470px, 100vw" />
                  </span>
                  <span className="gallery-caption deck-text">
                    <span className="gallery-head">
                      <span className="label deck-num text-mute">{item.number}</span>
                      <span className="gallery-title display t-s">{item.title}</span>
                    </span>
                    <span className="deck-lines lg:hidden">
                      <Dotted text={t.services[id].lines.join(' · ')} />
                    </span>
                    <span className="cta label mt-6 self-start lg:hidden">{t.nav.discover}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
