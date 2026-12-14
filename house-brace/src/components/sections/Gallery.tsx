import Link from 'next/link';
import type { CSSProperties } from 'react';
import { dictionaries, type Locale, serviceIds } from '@/content';
import { serviceMedia } from '@/content/media';
import { pageHref, serviceHref } from '@/content/routes';
import { d } from '@/lib/style';
import { Display } from '../Display';
import { Photo } from '../Photo';

/**
 * The eight services as a gallery of portraits. On wide screens the section
 * holds still while scrolling carries the row sideways; on phones (and where
 * scroll-linked animation is unavailable) the row is swiped.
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
              <Link key={id} href={serviceHref(locale, id)} className="gallery-card group block">
                <span className="gallery-photo ph block">
                  <Photo name={serviceMedia[id].photos[0]} alt={item.title} sizes="(min-width: 1024px) 470px, (min-width: 768px) 44vw, 78vw" />
                </span>
                <span className="mt-5 flex items-baseline gap-4 md:mt-6">
                  <span className="label text-mute">{item.number}</span>
                  <span className="gallery-title display t-s">{item.title}</span>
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
