'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

/** True once the page's opening screen (#top) has scrolled up behind the header. */
export function useHeroPassed() {
  const pathname = usePathname();
  const [state, setState] = useState({ path: '', passed: false });

  useEffect(() => {
    const hero = document.getElementById('top');
    if (!hero) return;
    const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 64;
    const observer = new IntersectionObserver(
      ([entry]) => setState({ path: pathname, passed: !entry.isIntersecting }),
      { rootMargin: `-${Math.round(headerH)}px 0px 0px 0px`, threshold: 0 },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, [pathname]);

  // A new page starts with its hero in view until the observer says otherwise.
  return state.path === pathname && state.passed;
}
