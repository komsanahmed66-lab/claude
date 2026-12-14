'use client';

import { useEffect } from 'react';

/**
 * Fades elements marked data-reveal in with a 12px rise as they enter the
 * viewport. The hidden state only applies when <html> has the `motion` class,
 * which the inline head script sets for browsers without reduced motion.
 */
export function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains('motion')) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}

/** Runs before first paint: enables motion unless the visitor prefers less. */
export const motionScript = `(function(d){try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){d.classList.add('motion')}}catch(e){}})(document.documentElement)`;
