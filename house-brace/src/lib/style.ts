import type { CSSProperties } from 'react';

/** Stagger for reveals and hero animations, in milliseconds (sets --d). */
export function d(ms: number): CSSProperties {
  return { '--d': `${ms}ms` } as CSSProperties;
}
