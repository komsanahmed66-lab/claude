import { type CSSProperties, type ElementType, Fragment } from 'react';
import type { RichText } from '@/content';
import { d } from '@/lib/style';

interface DisplayProps {
  text: RichText;
  as?: ElementType;
  className?: string;
  /** Classes per line (" / " splits lines). When given, each line is its own block. */
  lines?: string[];
  /** Reveal delay in ms. */
  delay?: number;
  /** At the top of a page: rise on load instead of on scroll. */
  load?: boolean;
  id?: string;
}

/** Splits a word into plain and accent pieces, carrying the accent state across words. */
function pieces(token: string, state: { accent: boolean }) {
  const out: { text: string; accent: boolean }[] = [];
  token.split('*').forEach((part, i) => {
    if (i > 0) state.accent = !state.accent;
    if (part) out.push({ text: part, accent: state.accent });
  });
  return out;
}

/**
 * A heading set in the display face. Copy markup is kept (" / " = line break,
 * *word* = accent), and every word sits in its own mask so the heading can
 * rise into place word by word.
 */
export function Display({ text, as: Tag = 'h2', className = '', lines, delay = 0, load = false, id }: DisplayProps) {
  let index = 0;
  const state = { accent: false };

  const rendered = text.split(' / ').map((line, li) => {
    const words = line.split(' ').filter(Boolean);
    const content = words.map((word, wi) => (
      <Fragment key={wi}>
        {wi > 0 && ' '}
        <span className="w">
          <span style={{ '--i': index++ } as CSSProperties}>
            {pieces(word, state).map((p, pi) => (p.accent ? <em key={pi}>{p.text}</em> : p.text))}
          </span>
        </span>
      </Fragment>
    ));
    if (lines) {
      return (
        <span key={li} className={`block ${lines[li] ?? ''}`}>
          {content}
        </span>
      );
    }
    return (
      <Fragment key={li}>
        {li > 0 && <br />}
        {content}
      </Fragment>
    );
  });

  return (
    <Tag
      id={id}
      data-reveal={load ? undefined : 'words'}
      className={`display ${load ? 'words-load' : ''} ${className}`}
      style={d(delay)}
    >
      {rendered}
    </Tag>
  );
}
