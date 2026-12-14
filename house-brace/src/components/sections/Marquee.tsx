import { Fragment } from 'react';

/**
 * A slow, endless band of the service names. Decorative: the same names are
 * links in the gallery above, so it is hidden from assistive technology.
 */
export function Marquee({ items }: { items: string[] }) {
  const group = (copy: number) => (
    <span className="marquee-group" key={copy}>
      {items.map((item, i) => (
        <Fragment key={item}>
          <span className={i % 2 ? 'marquee-alt' : undefined}>{item}</span>
          <span className="marquee-dot">·</span>
        </Fragment>
      ))}
    </span>
  );

  return (
    <div aria-hidden className="marquee border-y border-line">
      <div className="marquee-track display">{[0, 1].map(group)}</div>
    </div>
  );
}
