import { type Dictionary, journeyIds, type Locale } from '@/content';
import { discoveryAnchor, discoveryHref } from '@/content/routes';
import { contact, phoneUrl, primaryWhatsApp, whatsappUrl } from '@/content/site';
import { d } from '@/lib/style';
import { Display } from '../Display';
import { Photo } from '../Photo';
import { Dotted } from '../Rich';

/** The six journeys; each opens WhatsApp with a message in the page's language. */
export function JourneyGrid({ d: t }: { d: Dictionary }) {
  return (
    <ul className="grid gap-px border-y border-line-ink bg-line-ink md:grid-cols-2 lg:grid-cols-3">
      {journeyIds.map((id, i) => {
        const option = t.choose.options[id];
        const href = whatsappUrl(primaryWhatsApp, t.whatsappInterest.replace('{item}', option.title));
        return (
          <li key={id} data-reveal="fade" className="bg-paper" style={d(100 + (i % 3) * 110)}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="journey group relative flex h-full min-h-[136px] items-start gap-6 overflow-hidden px-1 py-8 transition-colors duration-700 ease-silk hover:text-white focus-visible:text-white focus-visible:outline-none md:min-h-[320px] md:flex-col md:justify-between md:gap-0 md:p-10 lg:min-h-[400px]"
            >
              <span className="display relative w-12 shrink-0 text-[34px] leading-none text-mute-ink italic transition-colors duration-700 group-hover:text-mute group-focus-visible:text-mute md:w-auto md:text-[64px]">
                {option.numeral}
              </span>
              <span className="relative block">
                <span className="display t-s block">{option.title}</span>
                <span className="mt-2 block font-light text-deep/70 transition-colors duration-700 group-hover:text-white/75 group-focus-visible:text-white/75 md:mt-3">
                  {option.subtitle}
                </span>
                <span
                  aria-hidden
                  className="mt-6 block h-px w-10 bg-current opacity-40 transition-[width,opacity] duration-1000 ease-silk group-hover:w-20 group-hover:opacity-100 md:mt-8"
                />
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

/** Choose your journey (paper), with its heading: on the home page. */
export function Journeys({ d: t }: { d: Dictionary }) {
  return (
    <section className="cv sec bg-paper text-deep">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-6">
          <div className="lg:col-span-8">
            <p data-reveal="fade" className="label text-mute-ink">
              {t.choose.eyebrow}
            </p>
            <Display text={t.choose.heading} className="t-xl mt-8 md:mt-10" delay={120} />
          </div>
          <p data-reveal="fade" className="label text-mute-ink lg:col-span-4 lg:text-end" style={d(400)}>
            <Dotted text={t.choose.line} />
          </p>
        </div>
        <div className="mt-16 md:mt-24">
          <JourneyGrid d={t} />
        </div>
      </div>
    </section>
  );
}

/**
 * Closing / contact (green). The end of every page; on the contact
 * page it is the page itself, with the heading as its title.
 */
export function Closing({ d: t, locale, page = false }: { d: Dictionary; locale: Locale; page?: boolean }) {
  const rows = [
    [
      { href: `mailto:${contact.email}`, text: contact.email },
      { href: contact.instagram.url, text: contact.instagram.handle, external: true },
    ],
    [
      { href: phoneUrl, text: contact.phone.display },
      { href: whatsappUrl(primaryWhatsApp), text: 'WhatsApp', external: true },
    ],
  ];

  return (
    <section
      id={page ? 'top' : undefined}
      className={`${page ? 'hero' : 'cv'} relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-8 py-36 text-center md:px-10 md:py-44`}
    >
      <div data-reveal="fade" className="w-28 md:w-44">
        <Photo name="house-brace-monogram-white" alt="House Brace" sizes="(min-width: 768px) 176px, 112px" />
      </div>
      <Display
        as={page ? 'h1' : 'h2'}
        load={page}
        text={t.closing.heading}
        className="t-xl mt-14 md:mt-16"
        delay={page ? 500 : 150}
      />
      <span data-reveal="line" aria-hidden className="rule rule-center mt-12" style={d(600)} />

      <div className="mt-12 space-y-5 md:mt-14 md:space-y-4">
        {rows.map((row, r) => (
          <ul
            key={r}
            dir="ltr"
            data-reveal="fade"
            style={d(700 + r * 140)}
            className="latin-display flex flex-col items-center gap-y-4 text-[clamp(19px,5.6vw,22px)] leading-tight md:flex-row md:justify-center md:text-[30px]"
          >
            {row.map((link, i) => (
              <li key={link.href} className="flex items-center">
                {i > 0 && (
                  <span aria-hidden className="hidden px-6 text-mute md:inline">
                    ·
                  </span>
                )}
                <a
                  href={link.href}
                  className="link-line text-white/90 transition-colors duration-500 hover:text-white"
                  {...('external' in link && link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {link.text}
                </a>
              </li>
            ))}
          </ul>
        ))}
      </div>

      {/* The discovery meeting form: further down on the contact page, on it from everywhere else. */}
      <a
        href={page ? `#${discoveryAnchor}` : discoveryHref(locale)}
        data-reveal="fade"
        style={d(1000)}
        className="cta label mt-14 max-w-[18rem] flex-col text-center text-white md:mt-16 md:max-w-none md:flex-row"
      >
        {t.discovery.cta}
      </a>
    </section>
  );
}
