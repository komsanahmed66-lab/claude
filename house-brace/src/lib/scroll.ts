import type Lenis from 'lenis';

/**
 * Smooth scrolling (Lenis) runs on desktops only; everything here also works
 * when it is absent and the page scrolls natively.
 */
let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

/** Freeze the page behind an overlay (the menu, the page curtain). */
export function lockScroll(locked: boolean) {
  document.documentElement.classList.toggle('scroll-locked', locked);
  if (locked) lenis?.stop();
  else lenis?.start();
}

/** Jump to the top at once (a new page). */
export function resetScroll() {
  if (lenis) {
    lenis.scrollTo(0, { immediate: true, force: true });
    lenis.resize();
  }
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
}

/** Jump at once to the section the address names (#discovery), if there is one. */
export function jumpToHash() {
  const id = decodeURIComponent(location.hash.slice(1));
  const el = id ? document.getElementById(id) : null;
  if (!el) return false;
  if (lenis) lenis.scrollTo(el, { immediate: true, force: true });
  else el.scrollIntoView({ block: 'start', behavior: 'instant' });
  return true;
}

/** Glide back to the top (a link to the page you are on). */
export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { duration: 1.6 });
  else window.scrollTo({ top: 0, behavior: 'smooth' });
}
