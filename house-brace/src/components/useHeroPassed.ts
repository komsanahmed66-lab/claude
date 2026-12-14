'use client';

import { useEffect, useState } from 'react';

/** True once the hero (#top) has scrolled up behind the header. */
export function useHeroPassed() {
  const [passed, setPassed] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('top');
    if (!hero) return;
    const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 64;
    const observer = new IntersectionObserver(([entry]) => setPassed(!entry.isIntersecting), {
      rootMargin: `-${Math.round(headerH)}px 0px 0px 0px`,
      threshold: 0,
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return passed;
}
