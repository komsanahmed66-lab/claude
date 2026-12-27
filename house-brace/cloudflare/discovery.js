// POST /api/discovery: the discovery meeting form on the contact page.
//
// The request is emailed to concierge@housebrace.com from that same mailbox,
// over Spacemail's SMTP (mail.spacemail.com:465, TLS), with Reply-To set to
// the guest so that answering the email answers them. Nothing is stored.
//
// The mailbox password is the Worker secret SMTP_PASSWORD (Cloudflare
// dashboard → Workers → claude → Settings → Variables and Secrets, type
// "Secret"). Without it the form answers 503 and the page offers email and
// WhatsApp instead. SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_TLS ("off" for a
// local test server) and DISCOVERY_TO can override the defaults below.
import { connect } from 'cloudflare:sockets';

const DEFAULTS = {
  host: 'mail.spacemail.com',
  port: 465,
  user: 'concierge@housebrace.com',
  to: 'concierge@housebrace.com',
};

const ORIGINS = new Set(['https://housebrace.com']);
const LOCALES = new Set(['en', 'ar', 'fr']);
const MAX_BODY = 16 * 1024;
// A person scrolls to the form and fills it in; a script posts at once.
const MIN_FILL_MS = 3000;
const EMAIL = /^[^\s@<>()[\]",;:\\]+@[^\s@<>()[\]",;:\\]+\.[^\s@<>()[\]",;:\\]{2,}$/;

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });

/** One line of text: no control characters (so nothing can add a mail header). */
const line = (v, max) =>
  typeof v === 'string'
    ? v
        .replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, max)
    : '';

const isLocal = (url) => url.hostname === 'localhost' || url.hostname === '127.0.0.1';

export async function discovery(request, env) {
  const url = new URL(request.url);
  if (request.method !== 'POST') return json(405, { error: 'method' });

  const origin = request.headers.get('origin');
  if (origin && !ORIGINS.has(origin) && !(isLocal(url) && origin === url.origin)) {
    return json(403, { error: 'origin' });
  }

  if (env.DISCOVERY_LIMIT) {
    const key = request.headers.get('cf-connecting-ip') || 'unknown';
    const { success } = await env.DISCOVERY_LIMIT.limit({ key });
    if (!success) return json(429, { error: 'busy' });
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY) return json(413, { error: 'size' });
  let form;
  try {
    form = JSON.parse(raw);
  } catch {
    return json(400, { error: 'json' });
  }
  if (!form || typeof form !== 'object') return json(400, { error: 'json' });

  // Bots fill the hidden field or post at once: tell them it worked, send nothing.
  if (line(form.check, 200) || !(Number(form.elapsed) >= MIN_FILL_MS)) return json(200, { ok: true });

  const name = line(form.name, 120);
  const email = line(form.email, 200);
  const subject = line(form.subject, 200);
  const page = line(form.page, 100);
  const locale = LOCALES.has(form.locale) ? form.locale : 'en';
  const lines = Array.isArray(form.lines) ? form.lines.slice(0, 16).map((l) => line(l, 2000)).filter(Boolean) : [];
  if (!name || !EMAIL.test(email) || !subject || !lines.length) return json(400, { error: 'fields' });

  if (!env.SMTP_PASSWORD) return json(503, { error: 'not_configured' });

  const to = env.DISCOVERY_TO || DEFAULTS.to;
  const from = env.SMTP_USER || DEFAULTS.user;
  const text = [
    ...lines.slice(0, 1),
    '',
    ...lines.slice(1),
    '',
    '—',
    `Sent from the discovery meeting form on housebrace.com${page.startsWith('/') ? page : ''} (${locale.toUpperCase()}).`,
    `Reply to this email to answer ${name}.`,
  ].join('\r\n');

  try {
    await sendMail(env, {
      from,
      fromName: 'House Brace website',
      to,
      replyTo: email,
      replyName: name,
      subject,
      text,
    });
  } catch (error) {
    // The reason goes to the Worker's logs; the page only learns it failed.
    console.error('discovery: email not sent:', error instanceof Error ? error.message : error);
    return json(502, { error: 'send' });
  }
  return json(200, { ok: true });
}

// ---------- Minimal SMTP client (cloudflare:sockets) ----------

const encoder = new TextEncoder();

function base64(text) {
  let binary = '';
  for (const byte of encoder.encode(text)) binary += String.fromCharCode(byte);
  return btoa(binary);
}

/** RFC 2047 encoded words of at most 75 characters, split between characters. */
function encodeWords(text) {
  if (/^[\x20-\x7e]*$/.test(text) && text.length <= 70) return text;
  const words = [];
  let chunk = '';
  for (const char of text) {
    if (encoder.encode(chunk + char).length > 45) {
      words.push(`=?UTF-8?B?${base64(chunk)}?=`);
      chunk = '';
    }
    chunk += char;
  }
  if (chunk) words.push(`=?UTF-8?B?${base64(chunk)}?=`);
  return words.join('\r\n ');
}

/** A display name: quoted when plain ASCII, encoded words otherwise. */
const displayName = (text) =>
  /^[\x20-\x7e]*$/.test(text) ? `"${text.replace(/["\\]/g, '')}"` : encodeWords(text);

function message({ from, fromName, to, replyTo, replyName, subject, text }) {
  const body = base64(text).replace(/.{1,76}/g, '$&\r\n');
  return [
    `From: ${displayName(fromName)} <${from}>`,
    `To: <${to}>`,
    `Reply-To: ${displayName(replyName)} <${replyTo}>`,
    `Subject: ${encodeWords(subject)}`,
    `Date: ${new Date().toUTCString()}`,
    `Message-ID: <${crypto.randomUUID()}@housebrace.com>`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
    '',
    body,
  ].join('\r\n');
}

async function sendMail(env, mail) {
  const hostname = env.SMTP_HOST || DEFAULTS.host;
  const port = Number(env.SMTP_PORT || DEFAULTS.port);
  const user = env.SMTP_USER || DEFAULTS.user;
  const socket = connect({ hostname, port }, { secureTransport: env.SMTP_TLS === 'off' ? 'off' : 'on' });
  const writer = socket.writable.getWriter();
  const reader = socket.readable.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = '';

  // One whole reply: "250-…" lines continue it, "250 …" ends it.
  const reply = async () => {
    for (;;) {
      const lines = buffer.split('\r\n');
      const end = lines.findIndex((l, i) => i < lines.length - 1 && /^\d{3}(?: |$)/.test(l));
      if (end >= 0) {
        buffer = lines.slice(end + 1).join('\r\n');
        return { code: Number(lines[end].slice(0, 3)), text: lines.slice(0, end + 1).join('\n') };
      }
      const { value, done } = await reader.read();
      if (done) throw new Error('connection closed');
      buffer += value;
    }
  };
  const expect = async (codes, command, label = command) => {
    if (command !== undefined) await writer.write(encoder.encode(`${command}\r\n`));
    const r = await reply();
    if (!codes.includes(r.code)) throw new Error(`${label ?? 'greeting'} → ${r.text.slice(0, 300)}`);
    return r;
  };

  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error('timed out')), 20000);
  });
  const dialogue = (async () => {
    await expect([220]);
    const ehlo = await expect([250], 'EHLO housebrace.com');
    const auth = (ehlo.text.match(/AUTH[ =]([^\n]*)/i)?.[1] ?? '').toUpperCase().split(/\s+/);
    if (auth.includes('PLAIN') || !auth.includes('LOGIN')) {
      await expect([235], `AUTH PLAIN ${base64(`\0${user}\0${env.SMTP_PASSWORD}`)}`, 'AUTH PLAIN');
    } else {
      await expect([334], 'AUTH LOGIN');
      await expect([334], base64(user), 'AUTH LOGIN user');
      await expect([235], base64(env.SMTP_PASSWORD), 'AUTH LOGIN password');
    }
    await expect([250], `MAIL FROM:<${mail.from}>`);
    await expect([250, 251], `RCPT TO:<${mail.to}>`);
    await expect([354], 'DATA');
    // Base64 lines never start with ".", so the body needs no dot-stuffing.
    await expect([250], `${message(mail)}\r\n.`, 'message');
    await writer.write(encoder.encode('QUIT\r\n')).catch(() => {});
  })();

  try {
    await Promise.race([dialogue, timeout]);
  } finally {
    clearTimeout(timer);
    dialogue.catch(() => {});
    socket.close().catch(() => {});
  }
}
