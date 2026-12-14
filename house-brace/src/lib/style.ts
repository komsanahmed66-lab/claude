import type { CSSProperties } from 'react';

/** Stagger for reveal / hero animations, in milliseconds. */
export function delay(ms: number): CSSProperties {
  return { '--delay': `${ms}ms` } as CSSProperties;
}
