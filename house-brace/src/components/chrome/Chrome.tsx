import type { ReactNode } from 'react';
import { dictionaries, type Locale, serviceIds } from '@/content';
import { pagePhotos, serviceMedia } from '@/content/media';
import { pageHref, pageKeys, serviceHref } from '@/content/routes';
import { contact, phoneUrl, primaryWhatsApp, whatsappUrl } from '@/content/site';
import { pad } from '@/lib/format';
import { Photo } from '../Photo';
import { Curtain } from './Curtain';
import { FloatingWhatsApp } from './FloatingWhatsApp';
import { type ContactLink, Header, type MenuLink } from './Header';
import { Motion } from './Motion';

export function contactLinks(): ContactLink[] {
  return [
    { href: `mailto:${contact.email}`, text: contact.email },
    { href: phoneUrl, text: contact.phone.display },
    { href: whatsappUrl(primaryWhatsApp), text: 'WhatsApp', external: true },
    { href: contact.instagram.url, text: contact.instagram.handle, external: true },
  ];
}

/** Everything around a page that stays put between pages: header, menu, curtain. */
export function Chrome({ locale, children }: { locale: Locale; children: ReactNode }) {
  const d = dictionaries[locale];
  const previewSizes = '(min-width: 1024px) 30vw, 1px';

  const pages: MenuLink[] = pageKeys.map((key, i) => ({
    key,
    href: pageHref(locale, key),
    label: key === 'contact' ? d.closing.heading : d.nav[key],
    number: pad(i + 1, locale),
    photo: <Photo name={pagePhotos[key]} alt="" sizes={previewSizes} />,
  }));
  const services: MenuLink[] = serviceIds.map((id) => ({
    key: id,
    href: serviceHref(locale, id),
    label: d.index.items[id].title,
    number: d.index.items[id].number,
    photo: <Photo name={serviceMedia[id].photos[0]} alt="" sizes={previewSizes} />,
  }));

  return (
    <>
      <Header
        locale={locale}
        nav={d.nav}
        servicesLabel={d.nav.services}
        contactLabel={d.closing.heading}
        whatsapp={whatsappUrl(primaryWhatsApp)}
        pages={pages}
        services={services}
        contact={contactLinks()}
        monogram={<Photo name="house-brace-monogram-white" alt="" priority sizes="(min-width: 768px) 56px, 40px" />}
      />
      <div id="page">{children}</div>
      <FloatingWhatsApp href={whatsappUrl(primaryWhatsApp)} />
      <Curtain monogram={<Photo name="house-brace-monogram-white" alt="" sizes="96px" />} />
      <Motion />
      <div aria-hidden className="grain" />
    </>
  );
}
