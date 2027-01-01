'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { setLenis } from '@/lib/scroll';

/**
 * Reveals elements marked data-reveal as they enter the viewport. The hidden
 * state only applies when <html> has the `motion` class, which the inline head
 * script sets for browsers without reduced motion. Runs again on every page.
 */
function useReveals() {
  const pathname = usePathname();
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

    document.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);
}

/** Smooth, weighted scrolling on desktops with a mouse or trackpad. Loaded after the page. */
function useSmoothScroll() {
  useEffect(() => {
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine || !document.documentElement.classList.contains('motion')) return;

    let stopped = false;
    let destroy = () => {};
    import('lenis').then(({ default: Lenis }) => {
      if (stopped) return;
      const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.085, wheelMultiplier: 0.9 });
      setLenis(lenis);
      destroy = () => {
        setLenis(null);
        lenis.destroy();
      };
    });
    return () => {
      stopped = true;
      destroy();
    };
  }, []);
}

/**
 * On wide screens the home gallery slides sideways as the page scrolls.
 * Browsers with scroll-linked animation do this in CSS; for the rest this
 * sets --p, from 0 to 1, as the section passes. (On phones and tablets the
 * services are stacking cards, which need no script.)
 */
function useGallerySlide() {
  const pathname = usePathname();
  useEffect(() => {
    if (!document.documentElement.classList.contains('motion')) return;
    if (CSS.supports('animation-timeline: view()')) return;
    const gallery = document.querySelector<HTMLElement>('.gallery');
    if (!gallery) return;

    const wide = matchMedia('(min-width: 1024px)');
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!wide.matches) return;
      const travel = gallery.offsetHeight - window.innerHeight;
      const p = travel > 0 ? Math.min(1, Math.max(0, -gallery.getBoundingClientRect().top / travel)) : 0;
      gallery.style.setProperty('--p', p.toFixed(4));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [pathname]);
}

/** A thin ring that trails the pointer and opens up over links. Mouse only. */
function Cursor() {
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ring.current;
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!el || !fine || !document.documentElement.classList.contains('motion')) return;

    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let frame = 0;

    const paint = () => {
      pos.x += (target.x - pos.x) * 0.2;
      pos.y += (target.y - pos.y) * 0.2;
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      frame = Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) > 0.1 ? requestAnimationFrame(paint) : 0;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      target.x = e.clientX;
      target.y = e.clientY;
      if (!el.dataset.on) {
        pos.x = target.x;
        pos.y = target.y;
        el.dataset.on = '';
      }
      const over = (e.target as Element | null)?.closest?.('a, button, [data-cursor]');
      el.toggleAttribute('data-hover', !!over);
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const leave = () => delete el.dataset.on;

    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <div ref={ring} aria-hidden className="cursor">
      <span />
    </div>
  );
}

export function Motion() {
  useReveals();
  useSmoothScroll();
  useGallerySlide();
  return <Cursor />;
}

/** Runs before first paint: enables motion unless the visitor prefers less. */
export const motionScript = `(function(d){try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){d.classList.add('motion')}}catch(e){}})(document.documentElement)`;
