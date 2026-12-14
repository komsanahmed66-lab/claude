import { type Dictionary, type ServiceId, serviceIds } from '@/content';
import { serviceMedia } from '@/content/media';
import { primaryWhatsApp, whatsappUrl } from '@/content/site';
import { d } from '@/lib/style';
import { Display } from '../Display';
import { IndexList } from '../IndexList';
import { Photo } from '../Photo';
import { Dotted, plain } from '../Rich';
import { Shot } from '../Shot';

/** 6. Index (green): "Everything, handled." and the eight services. */
export function ServiceIndex({ d: t }: { d: Dictionary }) {
  const items = serviceIds.map((id) => ({
    href: `#${serviceMedia[id].anchor}`,
    number: t.index.items[id].number,
    title: t.index.items[id].title,
  }));
  const previews = serviceIds.map((id) => (
    <Photo key={id} name={serviceMedia[id].photos[0]} alt="" sizes="280px" />
  ));

  return (
    <section id="services" className="sec border-t border-line">
      <div className="wrap grid gap-16 md:gap-20 lg:grid-cols-12 lg:gap-6">
        <div className="lg:sticky lg:top-40 lg:col-span-4 lg:self-start">
          <p data-reveal="fade" className="label text-mute">
            {t.index.eyebrow}
          </p>
          <Display text={t.index.heading} className="t-l mt-8 md:mt-10" delay={120} />
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <IndexList items={items} previews={previews} />
        </div>
      </div>
    </section>
  );
}

interface BlockProps {
  t: Dictionary;
  id: ServiceId;
}

function contactHref(t: Dictionary, id: ServiceId) {
  return whatsappUrl(primaryWhatsApp, t.whatsappInterest.replace('{item}', plain(t.index.items[id].title)));
}

/** N° number, title, hairline. */
function Head({
  t,
  id,
  className = '',
  center = false,
  size = 't-l',
  onPhoto = false,
}: BlockProps & { className?: string; center?: boolean; size?: string; onPhoto?: boolean }) {
  const s = t.services[id];
  return (
    <div className={`svc-head ${center ? 'flex flex-col items-center text-center' : ''} ${className}`}>
      <p data-reveal="fade" className={`label ${onPhoto ? 'text-white/80' : 'text-mute'}`}>
        {s.number}
      </p>
      <Display as="h3" text={s.title} className={`${size} mt-6 md:mt-8`} delay={100} />
      <span
        data-reveal="line"
        aria-hidden
        className={`rule mt-8 md:mt-10 ${center ? 'rule-center' : ''}`}
        style={d(500)}
      />
    </div>
  );
}

/** The short lines and the way to ask for it. */
function Body({ t, id, className = '', center = false }: BlockProps & { className?: string; center?: boolean }) {
  const s = t.services[id];
  return (
    <div className={`svc-body ${center ? 'flex flex-col items-center text-center' : ''} ${className}`}>
      <ul className="lede space-y-1.5 text-white/80">
        {s.lines.map((line, i) => (
          <li key={line} data-reveal="fade" style={d(200 + i * 90)}>
            <Dotted text={line} />
          </li>
        ))}
      </ul>
      <a
        href={contactHref(t, id)}
        target="_blank"
        rel="noopener noreferrer"
        data-reveal="fade"
        style={d(200 + s.lines.length * 90)}
        className="cta label mt-10 text-white md:mt-12"
      >
        {t.closing.heading}
      </a>
    </div>
  );
}

const rowY = 'py-20 md:py-28 lg:py-36';

/** One photo beside the text; it can run to the edge of the screen. */
function Single({ t, id, edge = true }: BlockProps & { edge?: boolean }) {
  const m = serviceMedia[id];
  const title = t.index.items[id].title;
  return (
    <article id={m.anchor} className={`cv ${rowY}`}>
      <div className="wrap svc" data-flip={m.photoFirst ? undefined : ''}>
        <Head t={t} id={id} />
        <div className={`svc-media mt-12 lg:mt-0 ${edge ? 'to-edge' : ''}`}>
          {edge ? (
            <Shot
              name={m.photos[0]}
              alt={title}
              sizes="(min-width: 1024px) 62vw, 100vw"
              className="bleed aspect-[4/5] md:aspect-[5/4] lg:mx-0 lg:aspect-auto lg:h-[min(96svh,980px)]"
            />
          ) : (
            <div className="relative md:mx-auto md:w-[78%] lg:ms-auto lg:me-0 lg:w-[82%]">
              {/* A second hairline frame, offset behind the photo. */}
              <span
                aria-hidden
                data-reveal="fade"
                style={d(600)}
                className="absolute inset-0 hidden border border-line [translate:calc(28px*var(--dir))_-28px] md:block"
              />
              <Shot
                name={m.photos[0]}
                alt={title}
                sizes="(min-width: 1024px) 46vw, (min-width: 768px) 78vw, 100vw"
                className="bleed aspect-[4/5] md:mx-0"
              />
            </div>
          )}
        </div>
        <Body t={t} id={id} className="mt-12 lg:mt-12" />
      </div>
    </article>
  );
}

/** A tall photo with a second one laid over its lower corner. */
function Pair({ t, id }: BlockProps) {
  const m = serviceMedia[id];
  const title = t.index.items[id].title;
  return (
    <article id={m.anchor} className={`cv ${rowY}`}>
      <div className="wrap svc" data-flip={m.photoFirst ? undefined : ''}>
        <Head t={t} id={id} />
        <div className="svc-media mt-12 lg:mt-0">
          <div className="grid grid-cols-12">
            <Shot
              name={m.photos[0]}
              alt={title}
              sizes="(min-width: 1024px) 48vw, 100vw"
              className="bleed col-span-12 aspect-[4/5] md:mx-0 md:col-span-10"
            />
            <div className="relative z-10 col-span-7 col-start-6 -mt-[52%] -me-(--gutter) border-[10px] border-e-0 border-deep md:col-span-6 md:col-start-7 md:-mt-[72%] md:me-0 md:border-[14px] md:border-e-[14px]">
              <Shot
                name={m.photos[1]}
                alt=""
                delay={350}
                sizes="(min-width: 1024px) 30vw, 58vw"
                className="aspect-[3/4]"
              />
            </div>
          </div>
        </div>
        <Body t={t} id={id} className="mt-12" />
      </div>
    </article>
  );
}

/** One large photo, two smaller beside it (below it on phones). */
function Trio({ t, id }: BlockProps) {
  const m = serviceMedia[id];
  const title = t.index.items[id].title;
  return (
    <article id={m.anchor} className={`cv ${rowY}`}>
      <div className="wrap svc" data-flip={m.photoFirst ? undefined : ''}>
        <Head t={t} id={id} />
        <div className="svc-media mt-12 lg:mt-0">
          <div className="grid grid-cols-2 gap-3 md:gap-5">
            <Shot
              name={m.photos[0]}
              alt={title}
              sizes="(min-width: 1024px) 28vw, 100vw"
              className="bleed col-span-2 aspect-[4/5] md:mx-0 md:aspect-[5/4] lg:col-span-1 lg:row-span-2 lg:aspect-auto lg:h-full"
            />
            <Shot
              name={m.photos[1]}
              alt=""
              delay={250}
              sizes="(min-width: 1024px) 28vw, 50vw"
              className="aspect-[3/4] lg:mt-28"
            />
            <Shot
              name={m.photos[2]}
              alt=""
              delay={450}
              sizes="(min-width: 1024px) 28vw, 50vw"
              className="mt-12 aspect-[3/4] lg:mt-0"
            />
          </div>
        </div>
        <Body t={t} id={id} className="mt-12" />
      </div>
    </article>
  );
}

/** Hotels & Villas: full screen on phones; a tall portrait with the title laid across it on wide screens. */
function Full({ t, id }: BlockProps) {
  const m = serviceMedia[id];
  const title = t.index.items[id].title;
  return (
    <article id={m.anchor} className="cv relative lg:py-36">
      <div className="relative mx-auto lg:w-[min(56svh,560px)]">
        <Shot
          name={m.photos[0]}
          alt={title}
          sizes="(min-width: 1024px) 560px, 100vw"
          className="h-svh min-h-[640px] lg:h-[min(100svh,1000px)] lg:min-h-[720px]"
        />
        {/* Dark scrim so the title reads over the photo. */}
        <div aria-hidden className="absolute inset-0 bg-linear-to-t from-deep/90 via-deep/50 to-deep/30" />
      </div>
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center px-(--gutter) pb-24 text-center lg:inset-y-0 lg:justify-center lg:pb-0">
        <Head t={t} id={id} center onPhoto size="t-xxl" />
        <Body t={t} id={id} center className="mt-10" />
      </div>
    </article>
  );
}

/** The Desert: three photos in a row, offset in height; stacked on phones. */
function Row({ t, id }: BlockProps) {
  const m = serviceMedia[id];
  const title = t.index.items[id].title;
  return (
    <article id={m.anchor} className={`cv ${rowY}`}>
      <div className="wrap">
        <div className="flex flex-col items-center text-center">
          <Head t={t} id={id} center size="t-xl" />
          <Body t={t} id={id} center className="mt-10" />
        </div>
        <div className="mt-16 grid gap-4 md:mt-24 md:grid-cols-3 md:items-start md:gap-5">
          <Shot
            name={m.photos[0]}
            alt={title}
            sizes="(min-width: 768px) 30vw, 100vw"
            className="bleed aspect-[4/5] md:mx-0 md:mt-28 md:aspect-[3/4]"
          />
          <Shot
            name={m.photos[1]}
            alt=""
            delay={200}
            sizes="(min-width: 768px) 30vw, 78vw"
            className="ms-auto w-[78%] aspect-[3/4] md:ms-0 md:w-full md:aspect-[9/16]"
          />
          <Shot
            name={m.photos[2]}
            alt=""
            delay={400}
            sizes="(min-width: 768px) 30vw, 78vw"
            className="w-[78%] aspect-[3/4] md:mt-56 md:w-full"
          />
        </div>
      </div>
    </article>
  );
}

/** 7. Services, in the order of the index. */
export function Services({ d: t }: { d: Dictionary }) {
  return (
    <div className="pb-12 md:pb-16">
      <Single t={t} id="jets" />
      <Single t={t} id="helicopters" edge={false} />
      <Pair t={t} id="chauffeur" />
      <Trio t={t} id="convoys" />
      <Full t={t} id="stays" />
      <Pair t={t} id="yacht" />
      <Row t={t} id="desert" />
      <Single t={t} id="afterdark" />
    </div>
  );
}
