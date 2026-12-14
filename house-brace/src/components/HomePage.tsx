import { dictionaries, type Locale } from '@/content';
import { primaryWhatsApp, whatsappUrl } from '@/content/site';
import { FloatingWhatsApp } from './FloatingWhatsApp';
import { Header } from './Header';
import { Photo } from './Photo';
import { RevealObserver } from './Reveal';
import { Closing, Journeys } from './sections/Closing';
import { About, Hero, Host, Manifesto } from './sections/Opening';
import { ServiceIndex, Services } from './sections/Services';

/** The whole one-page site; every locale renders this same tree. */
export function HomePage({ locale }: { locale: Locale }) {
  const d = dictionaries[locale];
  const whatsapp = whatsappUrl(primaryWhatsApp);

  return (
    <>
      <Header
        locale={locale}
        contactLabel={d.closing.heading}
        contactHref={whatsapp}
        monogram={<Photo name="house-brace-monogram-white" alt="" sizes="(min-width: 768px) 56px, 40px" />}
      />
      <main>
        <Hero d={d} />
        <Manifesto d={d} />
        <About d={d} />
        <Host d={d} />
        <ServiceIndex d={d} />
        <Services d={d} />
        <Journeys d={d} />
      </main>
      <Closing d={d} />
      <FloatingWhatsApp href={whatsapp} />
      <div aria-hidden className="grain" />
      <RevealObserver />
    </>
  );
}
