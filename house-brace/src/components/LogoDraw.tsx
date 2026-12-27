import type { CSSProperties } from 'react';
import { preload } from 'react-dom';
import manifest from '@/generated/images.json';
import logo from '@/lib/logo-strokes.json';

const meta = manifest['house-brace-logo-white'];
/** The logo's own shape, used as a mask so only the wordmark ever shows. */
const maskUrl = `/img/${meta.file}-${meta.widths[meta.widths.length - 1]}.webp`;

/** Seconds until the last stroke is finished. */
export const logoDrawEnd = logo.end;

/**
 * The House Brace wordmark written in, stroke by stroke, left to right, as
 * if by pen. The strokes are the logo's traced centre lines
 * (scripts/logo-strokes.py), masked by the logo itself. Decorative: the logo
 * image it sits over carries the name, and takes over once the ink is down.
 */
export function LogoDraw({ className, preloadMask = true }: { className?: string; preloadMask?: boolean }) {
  // The hero needs the mask at once; a drawing shown later (the thank-you) does not.
  if (preloadMask) preload(maskUrl, { as: 'image', fetchPriority: 'high' });
  const mask = `url(${maskUrl})`;
  return (
    <svg
      viewBox={`0 0 ${logo.width} ${logo.height}`}
      aria-hidden
      focusable="false"
      className={className}
      style={{ WebkitMaskImage: mask, maskImage: mask }}
    >
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {logo.strokes.map((s, i) => (
          <path
            key={i}
            d={s.d}
            strokeWidth={s.w}
            style={{ '--l': `${s.l}px`, '--d': `${s.delay}s`, '--t': `${s.dur}s` } as CSSProperties}
          />
        ))}
      </g>
    </svg>
  );
}
