import { type Dictionary, dictionaries, type Locale } from '@/content';
import { founderPhotos, photoIfPresent } from '@/content/media';
import { d } from '@/lib/style';
import { Display } from '../Display';
import { Shot } from '../Shot';

/** The House: the idea behind it (green). The heading on one side, the idea on the other. */
export function Idea({ d: t }: { d: Dictionary }) {
  const [first, second] = t.idea.paragraphs;
  return (
    <section className="cv sec">
      <div className="wrap lg:grid lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-7">
          <p data-reveal="fade" className="label text-mute">
            {t.idea.eyebrow}
          </p>
          <Display text={t.idea.heading} className="t-xxl mt-10 md:mt-14" delay={120} />
        </div>
        <div className="mt-16 max-w-[40rem] md:mt-20 lg:col-span-4 lg:col-start-9 lg:mt-0 lg:self-end">
          <p data-reveal="fade" style={d(200)} className="display t-m text-pretty">
            {first}
          </p>
          <span data-reveal="line" aria-hidden className="rule mt-10 md:mt-12" style={d(500)} />
          <p data-reveal="fade" style={d(350)} className="lede mt-10 text-white/75 md:mt-12">
            {second}
          </p>
        </div>
      </div>
    </section>
  );
}

/** The House: the founders (paper), side by side from tablets up, each with a portrait once there is one. */
export function Founders({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].founders;
  return (
    <section className="sec bg-paper text-deep">
      <div className="wrap">
        <p data-reveal="fade" className="label text-mute-ink">
          {t.eyebrow}
        </p>
        <Display text={t.heading} className="t-xxl mt-10 md:mt-14" delay={120} />

        <div className="mt-20 grid gap-20 md:mt-28 md:grid-cols-2 md:gap-x-12 lg:gap-x-24">
          {t.people.map((person, i) => {
            const photo = photoIfPresent(founderPhotos[i]);
            return (
              <article key={person.name} className="flex flex-col">
                {photo && (
                  <Shot
                    name={photo}
                    alt={person.name}
                    sizes="(min-width: 768px) 44vw, 100vw"
                    className="mb-10 aspect-[4/5] md:mb-12"
                    delay={i * 150}
                  />
                )}
                <div data-reveal="fade" style={d(150 + i * 150)} className="border-t border-line-ink pt-8 md:pt-10">
                  <p className="label text-mute-ink">{person.role}</p>
                  <h3 className="display t-l mt-5">{person.name}</h3>
                  <p className="lede mt-6 max-w-[30rem] text-deep/80">{person.bio}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
