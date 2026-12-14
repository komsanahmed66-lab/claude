import { Fragment } from 'react';
import type { RichText } from '@/content';

function accents(line: string, accentClass?: string) {
  return line.split(/\*([^*]+)\*/).map((part, i) =>
    i % 2 ? (
      <em key={i} className={accentClass}>
        {part}
      </em>
    ) : (
      part
    ),
  );
}

/** Renders copy markup: " / " becomes a line break, *word* the accent. */
export function Rich({ text, accentClass }: { text: RichText; accentClass?: string }) {
  return text.split(' / ').map((line, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {accents(line, accentClass)}
    </Fragment>
  ));
}

/** The same text without markup, for attributes and messages. */
export function plain(text: RichText) {
  return text.replace(/\*/g, '').split(' / ').join(' ');
}

/**
 * Text with " · " separators ("One house · One call · No limits"): each
 * segment stays on one line, so wrapping only ever happens at a dot.
 */
export function Dotted({ text }: { text: string }) {
  const parts = text.split(/\s*·\s*/);
  return parts.map((part, i) => (
    <Fragment key={i}>
      <span className="whitespace-nowrap">
        {part}
        {i < parts.length - 1 && ' ·'}
      </span>
      {i < parts.length - 1 && ' '}
    </Fragment>
  ));
}
