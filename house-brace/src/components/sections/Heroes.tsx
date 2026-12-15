import type { ReactNode } from 'react';
import type { RichText } from '@/content';
import { d } from '@/lib/style';
import { Display } from '../Display';
import { type ImageName, Photo } from '../Photo';
import { Dotted } from '../Rich';

/** A page's opening screen in type only: the title rising into place. */
export function PageHero({ eyebrow, title, line }: { eyebrow: string; title: RichText; line?: string }) {
  return (
    <section id="top" className="hero relative flex min-h-[max(88svh,560px)] flex-col justify-end overflow-hidden bg-deep">
      <div className="wrap relative pt-40 pb-24 md:pb-32">
        <p className="label text-mute">
          <span className="w">
            <span className="hero-mask" style={d(350)}>
              {eyebrow}
            </span>
          </span>
        </p>
        <Display as="h1" load text={title} className="t-xxl mt-8 md:mt-12" delay={450} />
        {line && (
          <p className="label mt-10 text-mute md:mt-14">
            <span className="w">
              <span className="hero-mask" style={d(1300)}>
                <Dotted text={line} />
              </span>
            </span>
          </p>
        )}
      </div>
    </section>
  );
}

interface SplitHeroProps {
  eyebrow: ReactNode;
  title: RichText;
  photo: ImageName;
  alt: string;
  children?: ReactNode;
}

/**
 * A page's opening screen with a photo: full screen with the title over it on
 * phones; on wide screens the photo takes one half, full height, the title the other.
 */
export function SplitHero({ eyebrow, title, photo, alt, children }: SplitHeroProps) {
  return (
    <section id="top" className="relative bg-deep lg:grid lg:min-h-[max(100svh,720px)] lg:grid-cols-2">
      <div className="hero-photo relative h-svh min-h-[600px] overflow-hidden lg:h-auto lg:min-h-0">
        <Photo name={photo} alt={alt} priority sizes="(min-width: 1024px) 50vw, 100vw" />
        {/* Scrims: the header reads at the top, the title at the bottom (phones). */}
        <div aria-hidden className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-deep/70 to-transparent" />
        <div aria-hidden className="absolute inset-0 bg-linear-to-t from-deep via-deep/50 to-transparent to-75% lg:hidden" />
      </div>
      <div className="absolute inset-x-0 bottom-0 px-(--gutter) pb-16 md:pb-20 lg:static lg:flex lg:flex-col lg:justify-center lg:px-[clamp(56px,6vw,128px)] lg:py-36">
        <div className="hero-rise label text-white/80" style={d(450)}>
          {eyebrow}
        </div>
        <Display as="h1" load text={title} className="t-hero mt-6 md:mt-8" delay={550} />
        <span aria-hidden className="hero-line rule mt-8 text-white md:mt-10" style={d(1100)} />
        {children && (
          <div className="hero-rise mt-8 md:mt-10" style={d(1250)}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
