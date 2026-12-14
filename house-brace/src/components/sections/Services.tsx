import { type Dictionary, type ServiceId, serviceIds } from '@/content';
import { serviceMedia } from '@/content/media';
import { primaryWhatsApp, whatsappUrl } from '@/content/site';
import { delay } from '@/lib/style';
import { Photo } from '../Photo';
import { Dotted, Rich } from '../Rich';

function interestLink(d: Dictionary, id: ServiceId) {
  return whatsappUrl(primaryWhatsApp, d.whatsappInterest.replace('{item}', d.index.items[id].title));
}

/** 6. Index (green): the eight services as a numbered list of anchors. */
export function ServiceIndex({ d }: { d: Dictionary }) {
  return (
    <section id="services" className="section-y">
      <div className="container-x">
        <div className="border-t border-line pt-20 md:pt-28" />
        <p data-reveal className="label text-mute">
          {d.index.eyebrow}
        </p>
        <h2 data-reveal className="display h-section mt-8" style={delay(100)}>
          <Rich text={d.index.heading} />
        </h2>
        <ol className="mt-16 grid md:mt-24 md:grid-flow-col md:grid-cols-2 md:grid-rows-4 md:gap-x-16 lg:gap-x-24">
          {serviceIds.map((id, i) => (
            <li
              key={id}
              data-reveal
              className={`border-b border-line ${i === 0 ? 'border-t' : ''} ${i === 4 ? 'md:border-t' : ''}`}
              style={delay(160 + (i % 4) * 70)}
            >
              <a
                href={`#${serviceMedia[id].anchor}`}
                className="group flex items-baseline gap-6 py-5 md:gap-8 md:py-6"
              >
                <span className="label w-9 shrink-0 text-mute">{d.index.items[id].number}</span>
                <span className="display h-item transition-[opacity,translate] duration-700 ease-soft group-hover:translate-x-1.5 group-hover:opacity-75 rtl:group-hover:-translate-x-1.5">
                  {d.index.items[id].title}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ServiceText({ d, id, onPhoto = false }: { d: Dictionary; id: ServiceId; onPhoto?: boolean }) {
  const s = d.services[id];
  return (
    <div>
      <p data-reveal className={`label ${onPhoto ? 'text-white/75' : 'text-mute'}`}>
        {s.number}
      </p>
      <h3 data-reveal className="display h-section mt-6 md:mt-8" style={delay(100)}>
        <Rich text={s.title} />
      </h3>
      <span data-reveal aria-hidden className="hairline mt-8 md:mt-10" style={delay(180)} />
      <ul className="lede mt-8 space-y-2 text-white/85 md:mt-10">
        {s.lines.map((line, i) => (
          <li key={line} data-reveal style={delay(240 + i * 70)}>
            <Dotted text={line} />
          </li>
        ))}
      </ul>
      <a
        data-reveal
        href={interestLink(d, id)}
        target="_blank"
        rel="noopener noreferrer"
        className="label text-link mt-10 text-white md:mt-12"
        style={delay(240 + s.lines.length * 70)}
      >
        {d.closing.heading}
      </a>
    </div>
  );
}

function ServicePhotos({ d, id }: { d: Dictionary; id: ServiceId }) {
  const { layout, photos } = serviceMedia[id];
  const alt = d.index.items[id].title;

  if (layout === 'single') {
    return (
      <div
        data-reveal
        className="photo aspect-[4/5] max-lg:mx-[calc(var(--gutter)*-1)] md:aspect-[4/3] lg:aspect-auto lg:h-[min(86svh,900px)]"
      >
        <Photo
          name={photos[0]}
          alt={alt}
          sizes="(min-width: 1440px) 760px, (min-width: 1024px) 55vw, 100vw"
          className="absolute inset-0"
        />
      </div>
    );
  }

  if (layout === 'pair') {
    // Mobile: the first photo full-bleed, the second smaller at the end.
    // Desktop: two staggered columns.
    return (
      <div className="grid grid-cols-5 items-start gap-3 md:gap-6 lg:grid-cols-2">
        {photos.map((name, i) => (
          <div
            key={name}
            data-reveal
            className={`photo ${
              i === 0
                ? 'col-span-5 aspect-[4/5] max-lg:mx-[calc(var(--gutter)*-1)] md:aspect-[4/3] lg:col-span-1 lg:mx-0 lg:aspect-[2/3]'
                : 'col-span-3 col-start-3 aspect-[3/4] lg:col-span-1 lg:col-start-auto lg:mt-28 lg:aspect-[2/3]'
            }`}
            style={delay(i * 150)}
          >
            <Photo
              name={name}
              alt={i === 0 ? alt : ''}
              sizes={
                i === 0
                  ? '(min-width: 1440px) 380px, (min-width: 1024px) 28vw, 100vw'
                  : '(min-width: 1440px) 380px, (min-width: 1024px) 28vw, 60vw'
              }
              className="absolute inset-0"
            />
          </div>
        ))}
      </div>
    );
  }

  // trio: one large, two small
  return (
    <div className="grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-[1.35fr_1fr] lg:grid-rows-2">
      {photos.map((name, i) => (
        <div
          key={name}
          data-reveal
          className={`photo ${
            i === 0
              ? 'col-span-2 aspect-[4/5] max-lg:mx-[calc(var(--gutter)*-1)] md:aspect-[4/3] lg:col-span-1 lg:row-span-2 lg:aspect-auto'
              : 'aspect-[4/5]'
          }`}
          style={delay(i * 120)}
        >
          <Photo
            name={name}
            alt={i === 0 ? alt : ''}
            sizes={
              i === 0
                ? '(min-width: 1440px) 440px, (min-width: 1024px) 32vw, 100vw'
                : '(min-width: 1440px) 330px, (min-width: 1024px) 24vw, 50vw'
            }
            className="absolute inset-0"
          />
        </div>
      ))}
    </div>
  );
}

function SplitService({ d, id }: { d: Dictionary; id: ServiceId }) {
  const { anchor, photoFirst } = serviceMedia[id];
  // Grid columns follow the writing direction, so Arabic mirrors automatically.
  const photoCols = photoFirst ? 'lg:col-start-1' : 'lg:col-start-6';
  const textCols = photoFirst ? 'lg:col-start-9' : 'lg:col-start-1';
  return (
    <section id={anchor} className="service-y">
      <div className="container-x">
        <div className="grid gap-14 md:gap-20 lg:grid-cols-12 lg:items-center lg:gap-x-12">
          <div className={`lg:col-span-4 lg:row-start-1 ${textCols}`}>
            <ServiceText d={d} id={id} />
          </div>
          <div className={`lg:col-span-7 lg:row-start-1 ${photoCols}`}>
            <ServicePhotos d={d} id={id} />
          </div>
        </div>
      </div>
    </section>
  );
}

/** 05 Hotels & Villas: full-width photo with the title over a dark scrim. */
function FullService({ d, id }: { d: Dictionary; id: ServiceId }) {
  const { anchor, photos } = serviceMedia[id];
  return (
    <section id={anchor} className="photo relative flex min-h-svh items-end md:min-h-[min(110vh,1100px)]">
      <div data-reveal className="absolute inset-0">
        <Photo name={photos[0]} alt={d.index.items[id].title} sizes="100vw" className="absolute inset-0" />
      </div>
      <div aria-hidden className="scrim absolute inset-0" />
      <div className="container-x relative pt-40 pb-24 md:pb-32 lg:pb-40">
        <div className="max-w-xl">
          <ServiceText d={d} id={id} onPhoto />
        </div>
      </div>
    </section>
  );
}

/** 07 The Desert: three photos in a row, stacked on mobile. */
function RowService({ d, id }: { d: Dictionary; id: ServiceId }) {
  const { anchor, photos } = serviceMedia[id];
  return (
    <section id={anchor} className="service-y">
      <div className="container-x">
        <div className="max-w-xl">
          <ServiceText d={d} id={id} />
        </div>
        <div className="mt-16 grid gap-3 md:mt-24 md:grid-cols-3 md:gap-6">
          {photos.map((name, i) => (
            <div key={name} data-reveal className="photo aspect-[4/5] md:aspect-[3/4]" style={delay(i * 150)}>
              <Photo
                name={name}
                alt={i === 0 ? d.index.items[id].title : ''}
                sizes="(min-width: 1440px) 440px, (min-width: 768px) 32vw, 100vw"
                className="absolute inset-0"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 7. Services, one block each. */
export function Services({ d }: { d: Dictionary }) {
  return (
    <>
      {serviceIds.map((id) => {
        const { layout } = serviceMedia[id];
        if (layout === 'full') return <FullService key={id} d={d} id={id} />;
        if (layout === 'row') return <RowService key={id} d={d} id={id} />;
        return <SplitService key={id} d={d} id={id} />;
      })}
    </>
  );
}
