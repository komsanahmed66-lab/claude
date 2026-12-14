'use client';

import { type CSSProperties, type PointerEvent, type ReactNode, useEffect, useRef, useState } from 'react';

export interface IndexItem {
  href: string;
  number: string;
  title: string;
}

const PREVIEW_W = 240;
const PREVIEW_H = (PREVIEW_W * 4) / 3;

/**
 * The service index. On desktops with a mouse, a portrait of the hovered
 * service follows the cursor; its photos only load once the pointer arrives.
 */
export function IndexList({ items, previews }: { items: IndexItem[]; previews: ReactNode[] }) {
  const [armed, setArmed] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const frame = useRef(0);
  const ease = useRef(0.14);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) ease.current = 1;
    return () => cancelAnimationFrame(frame.current);
  }, []);

  const paint = () => {
    const p = pos.current;
    const t = target.current;
    p.x += (t.x - p.x) * ease.current;
    p.y += (t.y - p.y) * ease.current;
    if (box.current) box.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
    frame.current =
      Math.abs(t.x - p.x) > 0.2 || Math.abs(t.y - p.y) > 0.2 ? requestAnimationFrame(paint) : 0;
  };

  const aim = (e: PointerEvent, jump = false) => {
    if (e.pointerType !== 'mouse' || !list.current) return;
    // Sit at the outer edge of the list (left in Arabic), clear of the titles,
    // drifting a little with the cursor; follow it up and down.
    const r = list.current.getBoundingClientRect();
    const rtl = getComputedStyle(list.current).direction === 'rtl';
    const base = rtl ? r.left : r.right - PREVIEW_W;
    const x = base + (e.clientX - (r.left + r.right) / 2) * 0.06;
    const y = Math.max(24, Math.min(e.clientY - PREVIEW_H / 2, window.innerHeight - PREVIEW_H - 24));
    target.current = { x, y };
    if (jump) pos.current = { x, y };
    if (!frame.current) frame.current = requestAnimationFrame(paint);
  };

  return (
    <>
      <ol
        ref={list}
        className="index-list border-t border-line"
        onPointerEnter={(e) => {
          if (e.pointerType !== 'mouse') return;
          setArmed(true);
          aim(e, true);
        }}
        onPointerMove={(e) => aim(e)}
        onPointerLeave={() => setActive(null)}
      >
        {items.map((item, i) => (
          <li key={item.href} data-reveal="fade" style={{ '--d': `${i * 70}ms` } as CSSProperties}>
            <a
              href={item.href}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(null)}
              className="index-row flex items-baseline gap-5 border-b border-line py-5 md:gap-10 md:py-7"
            >
              <span className="label w-8 shrink-0 text-mute md:w-12">{item.number}</span>
              <span className="index-title display t-m">{item.title}</span>
            </a>
          </li>
        ))}
      </ol>

      <div
        ref={box}
        aria-hidden
        className="index-preview pointer-events-none fixed top-0 left-0 z-30"
        style={{ width: PREVIEW_W, height: PREVIEW_H }}
      >
        {armed &&
          previews.map((preview, i) => (
            <div
              key={i}
              className="ph absolute inset-0 transition-[clip-path,opacity] duration-[900ms] ease-silk"
              style={{
                clipPath: active === i ? 'inset(0 0 0 0)' : 'inset(100% 0 0 0)',
                opacity: active === i ? 1 : 0,
              }}
            >
              {preview}
            </div>
          ))}
      </div>
    </>
  );
}
