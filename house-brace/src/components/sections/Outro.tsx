import { type Dictionary, journeyIds } from '@/content';
import { contact, primaryWhatsApp, whatsappUrl } from '@/content/site';
import { delay } from '@/lib/style';
import { Photo } from '../Photo';
import { Dotted, Rich } from '../Rich';

/** 8. Choose your journey (paper): six options, each opens WhatsApp prefilled. */
export function Journeys({ d }: { d: Dictionary }) {
  return (
    <section id="journey" className="section-y bg-paper text-deep">
      <div className="container-x">
        <p data-reveal className="label text-mute-ink">
          {d.choose.eyebrow}
        </p>
        <h2 data-reveal className="display h-section mt-8" style={delay(100)}>
          <Rich text={d.choose.heading} />
        </h2>
        <p data-reveal className="label mt-8 text-mute-ink" style={delay(180)}>
          <Dotted text={d.choose.line} />
        </p>

        <ul className="mt-16 grid gap-px border border-line-ink bg-line-ink md:mt-24 md:grid-cols-2 lg:grid-cols-3">
          {journeyIds.map((id, i) => {
            const option = d.choose.options[id];
            const href = whatsappUrl(primaryWhatsApp, d.whatsappInterest.replace('{item}', option.title));
            return (
              <li key={id} data-reveal className="bg-paper" style={delay(120 + (i % 3) * 90)}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full min-h-[184px] flex-col justify-between p-8 transition-colors duration-700 ease-soft hover:bg-deep hover:text-white focus-visible:bg-deep focus-visible:text-white focus-visible:outline-none md:min-h-[300px] md:p-10 lg:min-h-[340px]"
                >
                  <span className="display text-[28px] leading-none text-mute-ink italic transition-colors duration-700 group-hover:text-mute group-focus-visible:text-mute md:text-[32px]">
                    {option.numeral}
                  </span>
                  <span className="mt-10 block md:mt-14">
                    <span className="display h-item block">{option.title}</span>
                    <span className="mt-3 block font-light text-deep/75 transition-colors duration-700 group-hover:text-white/80 group-focus-visible:text-white/80">
                      {option.subtitle}
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** 9. Closing / contact (green, framed). */
export function Closing({ d }: { d: Dictionary }) {
  const links = [
    [
      { href: `mailto:${contact.email}`, text: contact.email },
      { href: contact.instagram.url, text: contact.instagram.handle, external: true },
    ],
    contact.whatsapp.map((w) => ({ href: whatsappUrl(w.number), text: w.display, external: true })),
  ];

  return (
    <footer id="contact" className="frame flex min-h-svh flex-col items-center justify-center px-10 py-36 text-center">
      <div data-reveal className="w-36 md:w-52">
        <Photo name="house-brace-monogram-white" alt="House Brace" sizes="(min-width: 768px) 208px, 144px" />
      </div>
      <h2 data-reveal className="display h-section mt-14 md:mt-16" style={delay(120)}>
        {d.closing.heading}
      </h2>
      <span data-reveal aria-hidden className="hairline mt-10" style={delay(200)} />
      <div className="mt-10 space-y-4 md:space-y-3">
        {links.map((row, r) => (
          <ul
            key={r}
            data-reveal
            dir="ltr"
            className="latin flex flex-col items-center gap-y-4 text-[17px] font-light md:flex-row md:justify-center md:text-[18px]"
            style={delay(260 + r * 90)}
          >
            {row.map((link, i) => (
              <li key={link.href} className="flex items-center">
                {i > 0 && (
                  <span aria-hidden className="hidden px-5 text-mute md:inline">
                    ·
                  </span>
                )}
                <a
                  href={link.href}
                  className="text-link text-white/90 hover:text-white"
                  {...('external' in link && link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {link.text}
                </a>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </footer>
  );
}
