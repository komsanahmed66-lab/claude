import type { Dictionary } from '@/content';
import { aboutPhoto } from '@/content/media';
import { Photo } from '../Photo';
import { Dotted, Rich } from '../Rich';
import { delay } from '@/lib/style';

/** 2. Hero: full-screen deep green, framed, wordmark centred. */
export function Hero({ d }: { d: Dictionary }) {
  return (
    <section id="top" className="frame relative flex min-h-svh flex-col items-center justify-center px-10 py-32">
      <div
        aria-hidden
        className="hero-in absolute end-[max(calc(var(--frame)+16px),var(--gutter),calc((100%-1440px)/2+var(--gutter)))] top-[calc(var(--frame)+var(--header-h)+4px)] w-10 md:w-14"
        style={delay(900)}
      >
        <Photo name="house-brace-monogram-white" alt="" sizes="(min-width: 768px) 56px, 40px" priority />
      </div>

      <h1 className="hero-in w-[min(78vw,540px)]" style={delay(150)}>
        <Photo name="house-brace-logo-white" alt="House Brace" sizes="(min-width: 768px) 540px, 78vw" priority />
      </h1>
      <p
        className="hero-in label label-center mt-8 text-center text-mute md:mt-10"
        style={delay(600)}
      >
        <Dotted text={d.cover.label} />
      </p>
    </section>
  );
}

/** 3. Manifesto (paper). */
export function Manifesto({ d }: { d: Dictionary }) {
  return (
    <section id="manifesto" className="section-y bg-paper text-deep">
      <div className="container-x flex flex-col items-center text-center">
        <div data-reveal className="w-16 md:w-20">
          <Photo name="house-brace-monogram-green" alt="" sizes="80px" />
        </div>
        <h2 data-reveal className="display h-display mt-12 md:mt-16" style={delay(120)}>
          <Rich text={d.manifesto.heading} />
        </h2>
        <span data-reveal aria-hidden className="hairline mt-12 md:mt-16" style={delay(240)} />
        <p
          data-reveal
          className="label label-center mt-10 text-mute-ink"
          style={delay(320)}
        >
          <Dotted text={d.manifesto.line} />
        </p>
      </div>
    </section>
  );
}

/** 4. About us (paper): photo full height on one side, text on the other. */
export function About({ d }: { d: Dictionary }) {
  return (
    <section id="about" className="bg-paper text-deep lg:grid lg:min-h-svh lg:grid-cols-2">
      <div data-reveal className="photo aspect-[4/5] md:aspect-[4/3] lg:aspect-auto">
        <Photo
          name={aboutPhoto}
          alt=""
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="absolute inset-0"
        />
      </div>
      <div className="flex flex-col justify-center px-(--gutter) py-24 md:py-32 lg:px-16 xl:px-28">
        <div className="max-w-[34rem]">
          <p data-reveal className="label text-mute-ink">
            {d.about.eyebrow}
          </p>
          <h2 data-reveal className="display h-section mt-8" style={delay(100)}>
            <Rich text={d.about.heading} />
          </h2>
          <span data-reveal aria-hidden className="hairline mt-10" style={delay(180)} />
          <div className="lede mt-10 space-y-6 text-deep/85">
            {d.about.paragraphs.map((p, i) => (
              <p key={i} data-reveal style={delay(240 + i * 80)}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** 5. Your personal host (green). */
export function Host({ d }: { d: Dictionary }) {
  const items = [d.host.withYou, d.host.sos];
  return (
    <section id="host" className="section-y">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:items-end lg:gap-x-16">
        <div className="lg:col-span-6">
          <p data-reveal className="label text-mute">
            {d.host.eyebrow}
          </p>
          <h2 data-reveal className="display h-section mt-8" style={delay(100)}>
            <Rich text={d.host.heading} />
          </h2>
        </div>
        <dl className="lg:col-span-5 lg:col-start-8">
          {items.map((item, i) => (
            <div
              key={item.title}
              data-reveal
              className="border-t border-line pt-6 pb-10 last:pb-0"
              style={delay(200 + i * 120)}
            >
              <dt className="label text-mute">{item.title}</dt>
              <dd className="lede mt-3 text-white/85">
                <Rich text={item.text} accentClass="accent text-white" />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
