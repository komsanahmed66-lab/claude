import Link from 'next/link';
import { type Dictionary, dictionaries, type Locale } from '@/content';
import { aboutPhoto } from '@/content/media';
import { pageHref } from '@/content/routes';
import { d } from '@/lib/style';
import { Display } from '../Display';
import { Frame } from '../Frame';
import { Photo } from '../Photo';
import { Dotted, Rich } from '../Rich';
import { Shot } from '../Shot';

/** Home hero: deep green, framed; the wordmark is written in, the label follows. */
export function Hero({ d: t }: { d: Dictionary }) {
  return (
    <section id="top" className="hero relative h-svh min-h-[560px] overflow-hidden bg-deep">
      <Frame />

      {/* Monogram, top right (top left in Arabic), under the header controls. */}
      <div
        className="hero-rise absolute end-[calc(var(--edge)-var(--hero-shift-x))] top-[calc(var(--frame)+var(--header-h)+6px)] w-10 md:w-12"
        style={d(1500)}
      >
        <Photo name="house-brace-monogram-white" alt="" sizes="48px" />
      </div>

      <div className="hero-out absolute inset-0 flex flex-col items-center justify-center px-12">
        <h1 className="hero-write w-[min(74vw,620px)]">
          <Photo
            name="house-brace-logo-white"
            alt="House Brace"
            sizes="(min-width: 1024px) 620px, 74vw"
            priority
          />
        </h1>
        <div className="mt-9 flex items-center gap-4 md:mt-12 md:gap-6">
          <span
            aria-hidden
            className="hero-line hidden h-px w-14 origin-right bg-white/35 md:block rtl:origin-left"
            style={d(1900)}
          />
          <p className="label whitespace-nowrap text-white/85">
            <span className="w">
              <span className="hero-mask" style={d(1500)}>
                <Dotted text={t.cover.label} />
              </span>
            </span>
          </p>
          <span
            aria-hidden
            className="hero-line hidden h-px w-14 origin-left bg-white/35 md:block rtl:origin-right"
            style={d(1900)}
          />
        </div>
      </div>

      {/* A thin line that slowly runs downward: there is more below. */}
      <span
        aria-hidden
        className="hero-cue absolute bottom-[calc(var(--frame)+28px)] left-1/2 h-14 w-px overflow-hidden bg-white/15 motion-safe:after:absolute motion-safe:after:inset-0 motion-safe:after:scale-y-0 motion-safe:after:bg-white/80 motion-safe:after:content-[''] md:h-20"
      />
    </section>
  );
}

/** Manifesto (paper). */
export function Manifesto({ d: t }: { d: Dictionary }) {
  return (
    <section className="sec bg-paper text-deep">
      <div className="wrap flex min-h-[64svh] flex-col items-center justify-center text-center">
        <div data-reveal="fade" className="w-12 md:w-16">
          <Photo name="house-brace-monogram-green" alt="" sizes="64px" />
        </div>
        <Display text={t.manifesto.heading} className="t-xl mt-12 md:mt-16" delay={150} />
        <span data-reveal="line" aria-hidden className="rule rule-center mt-12 md:mt-16" style={d(700)} />
        <p data-reveal="fade" className="label mt-10 text-mute-ink" style={d(850)}>
          <Dotted text={t.manifesto.line} />
        </p>
      </div>
    </section>
  );
}

/** Home: The House in brief. The arrival photo full height on one side, the opening line and a way in. */
export function HouseTeaser({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  return (
    <section className="cv bg-paper pb-28 text-deep md:pb-40 lg:pb-0">
      <div className="wrap svc lg:min-h-[max(100svh,860px)]">
        <div className="svc-head pt-28 md:pt-36 lg:col-start-8 lg:col-end-13 lg:pt-28">
          <p data-reveal="fade" className="label text-mute-ink">
            {t.about.eyebrow}
          </p>
          <Display text={t.about.heading} className="t-xl mt-8 md:mt-10" delay={120} />
          <span data-reveal="line" aria-hidden className="rule mt-10 md:mt-12" style={d(600)} />
        </div>

        <div className="svc-media to-edge mt-14 lg:col-start-1 lg:col-end-7 lg:mt-0">
          <Shot
            name={aboutPhoto}
            alt=""
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="bleed aspect-[4/5] md:aspect-[5/4] lg:mx-0 lg:aspect-auto lg:h-full"
          />
        </div>

        <div className="svc-body mt-14 max-w-[34rem] lg:col-start-8 lg:col-end-13 lg:mt-12 lg:pb-28">
          <p data-reveal="fade" className="display t-s text-pretty">
            {t.about.paragraphs[0]}
          </p>
          <Link href={pageHref(locale, 'house')} data-reveal="fade" style={d(200)} className="cta label mt-10 md:mt-12">
            {t.nav.house}
          </Link>
        </div>
      </div>
    </section>
  );
}

/** The House: the three paragraphs, the first set large. */
export function HouseStory({ d: t }: { d: Dictionary }) {
  const [first, ...rest] = t.about.paragraphs;
  return (
    <section className="sec bg-paper text-deep">
      <div className="wrap">
        <div className="mx-auto max-w-[60rem] text-center">
          <div data-reveal="fade" className="mx-auto w-12 md:w-16">
            <Photo name="house-brace-monogram-green" alt="" sizes="64px" />
          </div>
          <p data-reveal="fade" style={d(120)} className="display t-m mt-12 text-balance md:mt-16">
            {first}
          </p>
          <span data-reveal="line" aria-hidden className="rule rule-center mx-auto mt-12 md:mt-16" style={d(500)} />
        </div>
        <div className="mx-auto mt-16 grid max-w-[60rem] gap-8 md:mt-20 md:grid-cols-2 md:gap-16">
          {rest.map((p, i) => (
            <p key={i} data-reveal="fade" style={d(150 + i * 150)} className="lede text-deep/80">
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Your personal host (green): a staggered headline, then two promises. */
export function Host({ d: t }: { d: Dictionary }) {
  const items = [t.host.withYou, t.host.sos];
  return (
    <section className="cv sec">
      <div className="wrap">
        <p data-reveal="fade" className="label text-mute">
          {t.host.eyebrow}
        </p>
        <Display
          text={t.host.heading}
          className="t-xxl mt-10 md:mt-14"
          lines={['', 'ps-[10vw] md:ps-[18vw] lg:ps-[30%]']}
          delay={120}
        />

        <dl className="mt-20 grid md:mt-28 md:grid-cols-2 lg:ms-[30%]">
          {items.map((item, i) => (
            <div
              key={item.title}
              data-reveal="fade"
              className={`border-t border-line py-8 md:py-10 ${
                i === 0 ? 'md:pe-12' : 'md:border-s md:ps-12'
              }`}
              style={d(200 + i * 140)}
            >
              <dt className="display t-s">{item.title}</dt>
              <dd className="lede mt-4 max-w-[22rem] text-white/75">
                <Rich text={item.text} accentClass="accent text-white" />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
