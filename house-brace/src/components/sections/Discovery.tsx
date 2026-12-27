import type { CSSProperties } from 'react';
import { dictionaries, type Locale, serviceIds } from '@/content';
import { discoveryAnchor } from '@/content/routes';
import { contact, primaryWhatsApp } from '@/content/site';
import { d } from '@/lib/style';
import { Display } from '../Display';
import { DiscoveryForm } from '../DiscoveryForm';
import { LogoDraw, logoDrawEnd } from '../LogoDraw';
import { Photo } from '../Photo';

/** Contact page: the discovery meeting form (deep green). */
export function Discovery({ locale }: { locale: Locale }) {
  const dict = dictionaries[locale];
  const t = dict.discovery;

  // The thank-you is signed with the wordmark, written in as on the home page.
  const signature = (
    <div className="relative" style={{ '--end': `${logoDrawEnd}s` } as CSSProperties}>
      <Photo name="house-brace-logo-white" alt="House Brace" sizes="340px" className="logo-final" />
      <LogoDraw className="logo-draw" preloadMask={false} />
    </div>
  );

  return (
    <section id={discoveryAnchor} className="sec scroll-mt-24 border-t border-line bg-deep text-white">
      <div className="wrap">
        <div className="lg:grid lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-8">
            <p data-reveal="fade" className="label text-mute">
              {t.eyebrow}
            </p>
            <Display text={t.heading} className="t-xxl mt-10 md:mt-14" delay={120} />
          </div>
          <p
            data-reveal="fade"
            style={d(250)}
            className="lede mt-12 max-w-[34rem] text-white/75 lg:col-span-4 lg:col-start-9 lg:mt-0 lg:self-end"
          >
            {t.intro}
          </p>
        </div>

        <div data-reveal="fade" style={d(350)} className="lg:ms-[calc((100%+2rem)/12*1)] lg:max-w-[calc((100%+2rem)/12*10)]">
          <DiscoveryForm
            locale={locale}
            t={t}
            intro={dict.whatsappDiscovery}
            interests={serviceIds.map((id) => dict.index.items[id].title)}
            whatsapp={primaryWhatsApp}
            email={contact.email}
            signature={signature}
          />
        </div>
      </div>
    </section>
  );
}
