import type { Metadata } from 'next';
import { dictionaries, type Locale, type ServiceId, serviceIds } from '@/content';
import { aboutPhoto, pagePhotos, serviceMedia } from '@/content/media';
import { pageHref, pageRest } from '@/content/routes';
import { contact } from '@/content/site';
import { pageMetadata } from '@/lib/metadata';
import { Footer } from './Footer';
import { plain } from './Rich';
import { Closing, JourneyGrid, Journeys } from './sections/Closing';
import { Discovery } from './sections/Discovery';
import { Gallery } from './sections/Gallery';
import { PageHero, SplitHero } from './sections/Heroes';
import { Marquee } from './sections/Marquee';
import { Founders, Idea } from './sections/House';
import { Hero, Host, HouseStory, HouseTeaser, Manifesto } from './sections/Opening';
import { NextLink, NextService, ServiceFeatures, ServiceHero, ServicePhotos } from './sections/Service';
import { Stack } from './sections/Stack';

/* Every page exists in English, Arabic and French; the route files only pick the language. */

export function HomePage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  return (
    <>
      <main>
        <Hero d={t} />
        <Manifesto d={t} />
        <Gallery locale={locale} />
        <HouseTeaser locale={locale} />
        <Marquee items={serviceIds.map((id) => t.index.items[id].title)} />
        <Host d={t} />
        <Journeys d={t} />
      </main>
      <Footer locale={locale} />
    </>
  );
}

export function HousePage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  return (
    <>
      <main>
        <SplitHero eyebrow={t.about.eyebrow} title={t.about.heading} photo={aboutPhoto} alt="" />
        <HouseStory d={t} />
        <Idea d={t} />
        <Founders locale={locale} />
        <Host d={t} />
        <Manifesto d={t} />
        <NextLink label={t.nav.next} title={t.nav.services} href={pageHref(locale, 'services')} photo={pagePhotos.services} />
      </main>
      <Footer locale={locale} />
    </>
  );
}

export function ServicesPage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  return (
    <>
      <main>
        <PageHero eyebrow={t.index.eyebrow} title={t.index.heading} />
        <Stack locale={locale} />
        <NextLink label={t.nav.next} title={t.nav.journeys} href={pageHref(locale, 'journeys')} photo={pagePhotos.journeys} />
      </main>
      <Footer locale={locale} />
    </>
  );
}

export function ServicePage({ locale, id }: { locale: Locale; id: ServiceId }) {
  return (
    <>
      <main>
        <ServiceHero locale={locale} id={id} />
        <ServiceFeatures locale={locale} id={id} />
        <ServicePhotos locale={locale} id={id} />
        <NextService locale={locale} id={id} />
      </main>
      <Footer locale={locale} />
    </>
  );
}

export function JourneysPage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  return (
    <>
      <main>
        <PageHero eyebrow={t.choose.eyebrow} title={t.choose.heading} line={t.choose.line} />
        <section className="bg-paper py-24 text-deep md:py-36">
          <div className="wrap">
            <JourneyGrid d={t} />
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}

export function ContactPage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  return (
    <>
      <main>
        <Closing d={t} locale={locale} page />
        <Discovery locale={locale} />
      </main>
      <Footer locale={locale} closing={false} />
    </>
  );
}

/* ---------- Titles and descriptions, taken from the copy ---------- */

export const homeMetadata = (locale: Locale): Metadata => pageMetadata(locale);

export function houseMetadata(locale: Locale): Metadata {
  const t = dictionaries[locale];
  return pageMetadata(locale, { rest: pageRest('house'), title: t.nav.house, description: t.about.paragraphs[0] });
}

export function servicesMetadata(locale: Locale): Metadata {
  const t = dictionaries[locale];
  return pageMetadata(locale, { rest: pageRest('services'), title: t.nav.services });
}

export function serviceMetadata(locale: Locale, id: ServiceId): Metadata {
  const t = dictionaries[locale];
  return pageMetadata(locale, {
    rest: `/services/${serviceMedia[id].slug}`,
    title: t.index.items[id].title,
    description: t.services[id].lines.join(' · '),
  });
}

export function journeysMetadata(locale: Locale): Metadata {
  const t = dictionaries[locale];
  const options = Object.values(t.choose.options).map((o) => o.title);
  return pageMetadata(locale, {
    rest: pageRest('journeys'),
    title: t.nav.journeys,
    description: `${plain(t.choose.heading)} ${options.join(' · ')}`,
  });
}

export function contactMetadata(locale: Locale): Metadata {
  const t = dictionaries[locale];
  return pageMetadata(locale, {
    rest: pageRest('contact'),
    title: t.closing.heading,
    description: [contact.email, contact.phone.display, contact.instagram.handle].join(' · '),
  });
}
