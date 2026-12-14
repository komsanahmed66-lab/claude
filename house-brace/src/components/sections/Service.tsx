import Link from 'next/link';
import { dictionaries, type Locale, type ServiceId, serviceIds } from '@/content';
import { serviceMedia } from '@/content/media';
import { pageHref, serviceHref } from '@/content/routes';
import { primaryWhatsApp, whatsappUrl } from '@/content/site';
import { pad } from '@/lib/format';
import { d } from '@/lib/style';
import { type ImageName, Photo } from '../Photo';
import { plain } from '../Rich';
import { Shot } from '../Shot';
import { SplitHero } from './Heroes';

export function serviceContactHref(locale: Locale, id: ServiceId) {
  const t = dictionaries[locale];
  return whatsappUrl(primaryWhatsApp, t.whatsappInterest.replace('{item}', plain(t.index.items[id].title)));
}

/** Opening screen: the service's photo, its number and name, the way to ask for it. */
export function ServiceHero({ locale, id }: { locale: Locale; id: ServiceId }) {
  const t = dictionaries[locale];
  const s = t.services[id];
  return (
    <SplitHero
      eyebrow={
        <span className="flex items-center gap-3">
          <Link href={pageHref(locale, 'services')} className="link-line">
            {t.nav.services}
          </Link>
          <span aria-hidden className="text-white/40">
            ·
          </span>
          <span>{s.number}</span>
        </span>
      }
      title={s.title}
      photo={serviceMedia[id].photos[0]}
      alt={t.index.items[id].title}
    >
      <a href={serviceContactHref(locale, id)} target="_blank" rel="noopener noreferrer" className="cta label text-white">
        {t.closing.heading}
      </a>
    </SplitHero>
  );
}

/** What it includes, one line each, large. Lines with " · " are split into their parts. */
export function ServiceFeatures({ locale, id }: { locale: Locale; id: ServiceId }) {
  const t = dictionaries[locale];
  const items = t.services[id].lines.flatMap((line) => line.split(/\s*·\s*/));
  return (
    <section className="cv sec bg-paper text-deep">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-6">
        <p
          aria-hidden
          data-reveal="fade"
          className="display text-[clamp(6rem,4rem+14vw,17rem)] leading-[0.8] text-deep/10 italic lg:col-span-4 rtl:not-italic"
        >
          {t.index.items[id].number}
        </p>
        <div className="lg:col-span-7 lg:col-start-6">
        <ol className="border-t border-line-ink">
          {items.map((item, i) => (
            <li
              key={item}
              data-reveal="fade"
              style={d(i * 110)}
              className="flex items-baseline gap-6 border-b border-line-ink py-7 md:gap-10 md:py-10"
            >
              <span className="label w-8 shrink-0 text-mute-ink">{pad(i + 1, locale)}</span>
              <span className="display t-m">{item}</span>
            </li>
          ))}
        </ol>
        <a
          href={serviceContactHref(locale, id)}
          target="_blank"
          rel="noopener noreferrer"
          data-reveal="fade"
          className="cta label mt-12 md:mt-16"
        >
          {t.closing.heading}
        </a>
        </div>
      </div>
    </section>
  );
}

/** The service's other photos, if it has more than one. */
export function ServicePhotos({ locale, id }: { locale: Locale; id: ServiceId }) {
  const photos = serviceMedia[id].photos.slice(1) as ImageName[];
  if (!photos.length) return null;
  const title = dictionaries[locale].index.items[id].title;

  if (photos.length === 1) {
    return (
      <section className="cv bg-deep py-24 md:py-36">
        <div className="wrap">
          <div className="relative mx-auto w-full md:w-[64%] lg:w-[44%]">
            <span
              aria-hidden
              data-reveal="fade"
              style={d(600)}
              className="absolute inset-0 hidden border border-line [translate:calc(32px*var(--dir))_-32px] md:block"
            />
            <Shot name={photos[0]} alt={title} sizes="(min-width: 1024px) 44vw, (min-width: 768px) 64vw, 100vw" className="bleed aspect-[3/4] md:mx-0" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="cv bg-deep py-24 md:py-36">
      <div className="wrap grid grid-cols-12 gap-y-10 md:gap-x-6">
        <Shot
          name={photos[0]}
          alt={title}
          sizes="(min-width: 768px) 48vw, 100vw"
          className="bleed col-span-12 aspect-[4/5] md:col-span-6 md:mx-0"
        />
        <Shot
          name={photos[1]}
          alt=""
          delay={250}
          sizes="(min-width: 768px) 36vw, 72vw"
          className="col-span-9 col-start-4 aspect-[3/4] md:col-span-5 md:col-start-8 md:mt-48"
        />
      </div>
    </section>
  );
}

/** The next service, as a large link with its photo. The last leads back to the first. */
export function NextService({ locale, id }: { locale: Locale; id: ServiceId }) {
  const t = dictionaries[locale];
  const next = serviceIds[(serviceIds.indexOf(id) + 1) % serviceIds.length];
  return (
    <NextLink
      label={`${t.nav.next} · ${t.services[next].number}`}
      title={t.index.items[next].title}
      href={serviceHref(locale, next)}
      photo={serviceMedia[next].photos[0]}
    />
  );
}

/** "Next": the page that follows, as a large link with a photo. */
export function NextLink({ label, title, href, photo }: { label: string; title: string; href: string; photo: ImageName }) {
  return (
    <section className="cv border-t border-line bg-deep">
      <Link href={href} className="next-link group block">
        <span className="wrap grid items-center gap-12 py-24 md:py-32 lg:grid-cols-12 lg:gap-6 lg:py-40">
          <span className="block lg:col-span-7">
            <span data-reveal="fade" className="label block text-mute">
              {label}
            </span>
            <span className="next-title display t-xl mt-8 block md:mt-10">{title}</span>
            <span data-reveal="line" aria-hidden className="rule mt-10 text-white md:mt-12" style={d(400)} />
          </span>
          <span className="block lg:col-span-4 lg:col-start-9">
            <span className="next-photo ph block aspect-[4/5]">
              <Photo name={photo} alt="" sizes="(min-width: 1024px) 30vw, 100vw" />
            </span>
          </span>
        </span>
      </Link>
    </section>
  );
}
