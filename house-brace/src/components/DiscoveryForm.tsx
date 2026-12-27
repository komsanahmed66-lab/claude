'use client';

import { type FormEvent, type ReactNode, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { Dictionary, Locale } from '@/content';
import { whatsappUrl } from '@/content/site';
import { lockScroll } from '@/lib/scroll';
import { d } from '@/lib/style';
import { Display } from './Display';

interface Props {
  locale: Locale;
  t: Dictionary['discovery'];
  /** First line of the WhatsApp message. */
  intro: string;
  /** Services a guest can tick, in the page's language. */
  interests: string[];
  whatsapp: string;
  email: string;
  /** The House Brace wordmark, written in by pen on the thank-you screen. */
  signature: ReactNode;
}

interface Sent {
  heading: string;
  whatsapp: string;
  mail: string;
}

/** Text from the form, on one line and without the copy markup (* and " / "). */
const clean = (v: FormDataEntryValue | null) =>
  String(v ?? '')
    .replace(/[*/]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/**
 * The discovery meeting form. Sending it opens WhatsApp with the request
 * written out in the page's language, and the page answers with a thank-you
 * addressed to the guest by name, signed with the wordmark.
 */
export function DiscoveryForm({ locale, t, intro, interests, whatsapp, email, signature }: Props) {
  const [sent, setSent] = useState<Sent | null>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const submitButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!sent) return;
    lockScroll(true);
    dialog.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSent(null);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      lockScroll(false);
      submitButton.current?.focus({ preventScroll: true });
    };
  }, [sent]);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = clean(data.get('name'));
    if (!name) return;
    const title = clean(data.get('title'));
    const chosen = data.getAll('interests').map(clean).filter(Boolean);
    const f = t.fields;

    const rows: [string, string][] = [
      [f.name, title ? `${title} ${name}` : name],
      [f.email, clean(data.get('email'))],
      [f.interests, chosen.join(locale === 'ar' ? '، ' : ', ')],
      [f.dates, clean(data.get('dates'))],
      [f.guests, clean(data.get('guests'))],
      [f.time, clean(data.get('time'))],
      [f.notes, clean(data.get('notes'))],
    ];
    const colon = locale === 'fr' ? ' : ' : ': ';
    const message = [intro, '', ...rows.filter(([, v]) => v).map(([k, v]) => `${k}${colon}${v}`)].join('\n');

    // "Mr Hassan" in English and French; Arabic keeps the full name ("السيد كريم حسن").
    const words = name.split(' ');
    const addressed = !title ? words[0] : locale === 'ar' ? `${title} ${name}` : `${title} ${words[words.length - 1]}`;

    const wa = whatsappUrl(whatsapp, message);
    const mail = `mailto:${email}?subject=${encodeURIComponent(`${t.eyebrow} · ${name}`)}&body=${encodeURIComponent(message)}`;

    // Open WhatsApp while the click still counts as the guest's own; if the
    // browser refuses a new window, go there in this one.
    const win = window.open(wa, '_blank');
    if (win) win.opener = null;
    else window.location.href = wa;

    setSent({ heading: t.thanks.heading.replace('{name}', addressed), whatsapp: wa, mail });
  }

  const fieldId = (key: string) => `discovery-${key}`;

  return (
    <>
      <form onSubmit={submit} className="discovery mt-16 grid gap-x-12 gap-y-12 md:mt-20 md:grid-cols-2 md:gap-y-14">
        <fieldset className="md:col-span-2">
          <legend className="label text-mute-ink">{t.titleLabel}</legend>
          <div className="mt-5 flex flex-wrap gap-3">
            {t.titles.map((title) => (
              <label key={title} className="chip">
                <input type="radio" name="title" value={title} className="sr-only" />
                <span>{title}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor={fieldId('name')} className="label text-mute-ink">
            {t.fields.name}
          </label>
          <input id={fieldId('name')} name="name" required autoComplete="name" dir="auto" className="field" />
        </div>
        <div>
          <label htmlFor={fieldId('email')} className="label text-mute-ink">
            {t.fields.email}
          </label>
          <input id={fieldId('email')} name="email" type="email" autoComplete="email" dir="ltr" className="field" />
        </div>

        <fieldset className="md:col-span-2">
          <legend className="label text-mute-ink">{t.fields.interests}</legend>
          <div className="mt-5 flex flex-wrap gap-3">
            {interests.map((item) => (
              <label key={item} className="chip">
                <input type="checkbox" name="interests" value={item} className="sr-only" />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor={fieldId('dates')} className="label text-mute-ink">
            {t.fields.dates}
          </label>
          <input id={fieldId('dates')} name="dates" dir="auto" className="field" />
        </div>
        <div>
          <label htmlFor={fieldId('guests')} className="label text-mute-ink">
            {t.fields.guests}
          </label>
          <input id={fieldId('guests')} name="guests" type="number" min={1} inputMode="numeric" className="field" />
        </div>
        <div className="md:col-span-2">
          <label htmlFor={fieldId('time')} className="label text-mute-ink">
            {t.fields.time}
          </label>
          <input id={fieldId('time')} name="time" dir="auto" className="field" />
        </div>
        <div className="md:col-span-2">
          <label htmlFor={fieldId('notes')} className="label text-mute-ink">
            {t.fields.notes}
          </label>
          <textarea id={fieldId('notes')} name="notes" rows={3} dir="auto" className="field resize-y" />
        </div>

        <div className="flex flex-col items-start gap-6 md:col-span-2 md:flex-row md:items-center md:gap-10">
          <button ref={submitButton} type="submit" className="submit label">
            {t.submit}
          </button>
          <p className="label text-mute-ink">{t.note}</p>
        </div>
      </form>

      {/* On <body>: the section's reveal animation would otherwise hold the fixed screen inside it. */}
      {sent &&
        createPortal(
        <div
          ref={dialog}
          role="dialog"
          aria-modal="true"
          aria-labelledby="discovery-thanks"
          tabIndex={-1}
          data-lenis-prevent
          className="thanks fixed inset-0 z-60 overflow-y-auto bg-deep text-white outline-none"
        >
          <div className="flex min-h-full flex-col items-center justify-center px-8 py-28 text-center">
            <p className="hero-mask label text-mute" style={d(700)}>
              {t.eyebrow}
            </p>
            <Display as="h2" id="discovery-thanks" load text={sent.heading} className="t-xl mt-10" delay={850} />
            <span aria-hidden className="hero-line rule rule-center mt-12" style={d(1500)} />
            <p className="hero-rise lede mt-10 max-w-[32rem] text-pretty text-white/75" style={d(1600)}>
              {t.thanks.text}
            </p>
            <div className="sign mt-14 w-[min(64vw,340px)] md:mt-16">{signature}</div>
            <ul className="hero-rise mt-14 flex flex-col items-center gap-6 md:mt-16 md:flex-row md:gap-12" style={d(2200)}>
              <li>
                <a href={sent.whatsapp} target="_blank" rel="noopener noreferrer" className="cta label text-white">
                  {t.thanks.again}
                </a>
              </li>
              <li>
                <a href={sent.mail} className="label link-line text-white/70 hover:text-white">
                  {t.thanks.email}
                </a>
              </li>
              <li>
                <button type="button" onClick={() => setSent(null)} className="label link-line text-white/70 hover:text-white">
                  {t.thanks.close}
                </button>
              </li>
            </ul>
          </div>
        </div>,
          document.body,
        )}
    </>
  );
}
