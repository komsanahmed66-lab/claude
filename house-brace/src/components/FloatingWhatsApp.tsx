'use client';

import { useHeroPassed } from './useHeroPassed';

/** Mobile only. Bottom-right, or bottom-left in Arabic (inline-end). */
export function FloatingWhatsApp({ href }: { href: string }) {
  const visible = useHeroPassed();

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      lang="en"
      tabIndex={visible ? undefined : -1}
      aria-hidden={visible ? undefined : true}
      className="latin fixed end-4 z-40 flex size-[72px] items-center justify-center rounded-full border border-white/85 bg-deep text-[11px] font-normal tracking-[0.06em] text-white transition-[opacity,transform] duration-700 ease-soft md:hidden"
      style={{
        bottom: 'calc(16px + env(safe-area-inset-bottom, 0px))',
        opacity: visible ? 1 : 0,
        transform: visible ? 'none' : 'translate3d(0, 12px, 0)',
        pointerEvents: visible ? 'auto' : 'none',
      }}
    >
      WhatsApp
    </a>
  );
}
