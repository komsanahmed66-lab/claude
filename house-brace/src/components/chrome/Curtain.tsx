'use client';

import { usePathname, useRouter } from 'next/navigation';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { splitPath } from '@/content/routes';
import { jumpToHash, lockScroll, resetScroll, scrollToTop } from '@/lib/scroll';

type Phase = 'idle' | 'cover' | 'reveal';

const COVER_MS = 850;
const REVEAL_MS = 1100;
/** Lift the curtain even if the next page is slow to arrive. */
const MAX_WAIT_MS = 5000;

export const CLOSE_MENU_EVENT = 'hb:close-menu';

/**
 * Page changes: a deep green curtain with the monogram rises over the page,
 * the next page is put in place behind it, then the curtain lifts away.
 * Every internal link gets this without extra markup. Browser back and
 * forward stay instant, and with reduced motion links simply navigate.
 */
export function Curtain({ monogram }: { monogram: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>('idle');
  const waiting = useRef<{ from: string; timer: number } | null>(null);
  const revealRef = useRef<() => void>(() => {});

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a');
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;

      const here = location.pathname.replace(/\/$/, '') || '/';
      const there = url.pathname.replace(/\/$/, '') || '/';
      if (there === here) {
        // In-page anchors keep their default; a link to this page glides to the top.
        if (url.hash) return;
        e.preventDefault();
        window.dispatchEvent(new Event(CLOSE_MENU_EVENT));
        scrollToTop();
        return;
      }

      e.preventDefault();
      const sameLanguage = splitPath(there).locale === splitPath(here).locale;
      // Behind the curtain the scroll is set on reveal; without it, Next.js
      // opens the new page at the top (or at its #section).
      const go = (scroll = false) =>
        sameLanguage ? router.push(url.pathname + url.hash, { scroll }) : location.assign(url.href);

      if (!document.documentElement.classList.contains('motion') || waiting.current) {
        if (!waiting.current) go(true);
        return;
      }

      lockScroll(true);
      setPhase('cover');
      const timer = window.setTimeout(() => {
        go();
        // If the page takes too long, lift the curtain on whatever is there.
        if (waiting.current) waiting.current.timer = window.setTimeout(() => reveal(), MAX_WAIT_MS);
      }, COVER_MS);
      waiting.current = { from: here, timer };
    };

    const reveal = () => {
      if (waiting.current) window.clearTimeout(waiting.current.timer);
      waiting.current = null;
      resetScroll();
      jumpToHash();
      lockScroll(false);
      requestAnimationFrame(() => requestAnimationFrame(() => setPhase('reveal')));
      window.setTimeout(() => setPhase('idle'), REVEAL_MS + 100);
    };
    revealRef.current = reveal;

    window.addEventListener('click', onClick, true);
    return () => window.removeEventListener('click', onClick, true);
  }, [router]);

  // The new page has rendered behind the curtain: put it at the top and lift.
  useEffect(() => {
    if (waiting.current && waiting.current.from !== pathname) revealRef.current();
  }, [pathname]);

  return (
    <div aria-hidden className="curtain" data-phase={phase}>
      <div className="curtain-mark">{monogram}</div>
      <span className="curtain-line" />
    </div>
  );
}
