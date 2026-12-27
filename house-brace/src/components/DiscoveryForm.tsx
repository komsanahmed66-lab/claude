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
  /** First line of the request. */
  intro: string;
  /** Services a guest can tick, in the page's language. */
  interests: string[];
  whatsapp: string;
  /** The house's address, for the email fallback. */
  email: string;
  /** The House Brace wordmark, written in by pen on the thank-you screen. */
  signature: ReactNode;
}

/** The same request by email or WhatsApp, offered if it could not be sent. */
interface Fallback {
  mail: string;
  whatsapp: string;
}

/** Text from the form, on one line and without the copy markup (* and " / "). */
const clean = (v: FormDataEntryValue | null) =>
  String(v ?? '')
    .replace(/[*/]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/**
 * The discovery meeting form. Sending it emails the request, written out in
 * the page's language, to the house (POST /api/discovery, see
 * cloudflare/discovery.js), and the page answers with a thank-you addressed
 * to the guest by name, signed with the wordmark. If the email cannot be
 * sent, the guest is offered the same request by email or WhatsApp.
 */
export function DiscoveryForm({ locale, t, intro, interests, whatsapp, email, signature }: Props) {
  /** The thank-you heading once the request is sent. */
  const [sent, setSent] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [fallback, setFallback] = useState<Fallback | null>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const submitButton = useRef<HTMLButtonElement>(null);
  const failedNote = useRef<HTMLDivElement>(null);
  // When the form appeared: the server ignores requests sent in a blink.
  const shownAt = useRef(0);

  useEffect(() => {
    shownAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (fallback) failedNote.current?.focus({ preventScroll: false });
  }, [fallback]);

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

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = clean(data.get('name'));
    const from = clean(data.get('email'));
    if (!name || !from) return;
    const title = clean(data.get('title'));
    const fullName = title ? `${title} ${name}` : name;
    const chosen = data.getAll('interests').map(clean).filter(Boolean);
    const f = t.fields;

    const rows: [string, string][] = [
      [f.name, fullName],
      [f.email, from],
      [f.phone, clean(data.get('phone'))],
      [f.interests, chosen.join(locale === 'ar' ? '، ' : ', ')],
      [f.dates, clean(data.get('dates'))],
      [f.guests, clean(data.get('guests'))],
      [f.time, clean(data.get('time'))],
      [f.notes, clean(data.get('notes'))],
    ];
    const colon = locale === 'fr' ? ' : ' : ': ';
    const lines = rows.filter(([, v]) => v).map(([k, v]) => `${k}${colon}${v}`);
    const message = [intro, '', ...lines].join('\n');
    const subject = `${t.eyebrow} · ${fullName}`;

    // "Mr Hassan" in English and French; Arabic keeps the full name ("السيد كريم حسن").
    const words = name.split(' ');
    const addressed = !title ? words[0] : locale === 'ar' ? `${title} ${name}` : `${title} ${words[words.length - 1]}`;

    setSending(true);
    setFallback(null);
    try {
      const response = await fetch('/api/discovery', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          locale,
          name: fullName,
          email: from,
          subject,
          lines: [intro, ...lines],
          page: window.location.pathname,
          check: clean(data.get('check')),
          elapsed: Date.now() - shownAt.current,
        }),
        signal: AbortSignal.timeout(30000),
      });
      const result: { ok?: boolean } | null = await response.json().catch(() => null);
      if (!response.ok || !result?.ok) throw new Error(`status ${response.status}`);
      form.reset();
      setSent(t.thanks.heading.replace('{name}', addressed));
    } catch {
      setFallback({
        mail: `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`,
        whatsapp: whatsappUrl(whatsapp, message),
      });
    } finally {
      setSending(false);
    }
  }

  const fieldId = (key: string) => `discovery-${key}`;

  return (
    <>
      <form onSubmit={submit} className="discovery form-frame mt-12 grid grid-cols-2 items-end gap-x-4 gap-y-8 px-4 py-8 sm:p-10 md:mt-20 md:grid-cols-6 md:gap-x-10 md:gap-y-12 lg:p-16">
        <fieldset className="col-span-2 md:col-span-6">
          <legend className="label form-label">{t.titleLabel}</legend>
          <div className="mt-4 flex flex-wrap gap-2 md:mt-5 md:gap-3">
            {t.titles.map((title) => (
              <label key={title} className="chip">
                <input type="radio" name="title" value={title} className="sr-only" />
                <span>{title}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="col-span-2">
          <label htmlFor={fieldId('name')} className="label form-label">
            {t.fields.name}
          </label>
          <input id={fieldId('name')} name="name" required autoComplete="name" dir="auto" className="field" />
        </div>
        <div className="md:col-span-2">
          <label htmlFor={fieldId('email')} className="label form-label">
            {t.fields.email}
          </label>
          <input id={fieldId('email')} name="email" type="email" required autoComplete="email" dir="ltr" className="field" />
        </div>
        <div className="md:col-span-2">
          <label htmlFor={fieldId('phone')} className="label form-label">
            {t.fields.phone}
          </label>
          <input id={fieldId('phone')} name="phone" type="tel" autoComplete="tel" dir="ltr" className="field" />
        </div>

        <fieldset className="col-span-2 md:col-span-6">
          <legend className="label form-label">{t.fields.interests}</legend>
          <div className="mt-4 flex flex-wrap gap-2 md:mt-5 md:gap-3">
            {interests.map((item) => (
              <label key={item} className="chip">
                <input type="checkbox" name="interests" value={item} className="sr-only" />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="md:col-span-2">
          <label htmlFor={fieldId('dates')} className="label form-label">
            {t.fields.dates}
          </label>
          <input id={fieldId('dates')} name="dates" dir="auto" className="field" />
        </div>
        <div className="md:col-span-2">
          <label htmlFor={fieldId('guests')} className="label form-label">
            {t.fields.guests}
          </label>
          <input id={fieldId('guests')} name="guests" type="number" min={1} inputMode="numeric" className="field" />
        </div>
        <div className="col-span-2">
          <label htmlFor={fieldId('time')} className="label form-label">
            {t.fields.time}
          </label>
          <input id={fieldId('time')} name="time" dir="auto" className="field" />
        </div>
        <div className="col-span-2 md:col-span-6">
          <label htmlFor={fieldId('notes')} className="label form-label">
            {t.fields.notes}
          </label>
          <textarea id={fieldId('notes')} name="notes" rows={2} dir="auto" className="field resize-y" />
        </div>

        {/* Left empty by people; scripts fill it in, and the server ignores them. */}
        <div hidden aria-hidden>
          <input name="check" tabIndex={-1} autoComplete="off" aria-label="check" />
        </div>

        <div className="col-span-2 flex flex-col items-stretch gap-4 md:col-span-6 md:flex-row md:items-center md:gap-10">
          <button ref={submitButton} type="submit" disabled={sending} aria-busy={sending} className="btn label w-full md:w-auto md:shrink-0">
            {sending ? t.sending : t.submit}
          </button>
          <p className="label text-mute">{t.note}</p>
        </div>

        {fallback && (
          <div
            ref={failedNote}
            role="alert"
            tabIndex={-1}
            className="col-span-2 border-t border-line pt-8 outline-none md:col-span-6"
          >
            <p className="lede max-w-[34rem] text-white/80">{t.failed.text}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-10 gap-y-5">
              <a href={fallback.mail} className="cta label text-white">
                {t.failed.email}
              </a>
              <a href={fallback.whatsapp} target="_blank" rel="noopener noreferrer" className="label link-line text-white">
                {t.failed.whatsapp}
              </a>
            </div>
          </div>
        )}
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
            <Display as="h2" id="discovery-thanks" load text={sent} className="t-xl mt-10" delay={850} />
            <span aria-hidden className="hero-line rule rule-center mt-12" style={d(1500)} />
            <p className="hero-rise lede mt-10 max-w-[32rem] text-pretty text-white/75" style={d(1600)}>
              {t.thanks.text}
            </p>
            <div className="sign mt-14 w-[min(64vw,340px)] md:mt-16">{signature}</div>
            <ul className="hero-rise mt-14 flex flex-col items-center gap-6 md:mt-16 md:flex-row md:gap-12" style={d(2200)}>
              <li>
                <a
                  href={whatsappUrl(whatsapp, intro)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta label text-white"
                >
                  {t.thanks.whatsapp}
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
