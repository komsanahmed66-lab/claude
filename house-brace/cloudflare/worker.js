// Cloudflare Worker in front of the static site. It runs first for every
// page (see run_worker_first in wrangler.jsonc; images and /_next/static/
// skip it) and does four things.
//
// 1. One address for search engines: www.housebrace.com and the Worker's
//    *.workers.dev addresses serve the same site, so they redirect
//    permanently to https://housebrace.com, keeping the path.
//
// 2. Plain http:// requests are sent to https:// for good. Cloudflare answers
//    on both, and the zone's "Always Use HTTPS" setting is off.
//
// 3. Next.js's prefetch files have names with characters such as "!" and "$"
//    (e.g. /__next.!KGVuKQ.txt, …services.$d$slug.__PAGE__.txt). Cloudflare's
//    asset server redirects any other spelling of them ("%21", a bare "$") to
//    its own, and a client or proxy that re-spells the URL turns that into an
//    endless redirect. Asking the asset server for its own spelling (each path
//    segment as encodeURIComponent writes it) serves the file directly.
//
// 4. POST /api/discovery emails the discovery meeting form to the house
//    (see discovery.js).
//
// Everything else is served from the assets, which add the headers in
// public/_headers.
import { discovery } from './discovery.js';

const CANONICAL_HOST = 'housebrace.com';
const ALIAS_HOST = /^(?:www\.housebrace\.com|[^.]+\.[^.]+\.workers\.dev)$/i;

const canonical = (segment) => {
  try {
    return encodeURIComponent(decodeURIComponent(segment));
  } catch {
    return segment;
  }
};

// `wrangler dev` serves http://localhost; leave that alone.
const isLocal = (hostname) =>
  hostname === 'localhost' ||
  hostname.endsWith('.localhost') ||
  hostname === '127.0.0.1' ||
  hostname === '[::1]';

const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);

    // One hop, whatever the scheme: http://www.… goes straight to https://housebrace.com.
    if (ALIAS_HOST.test(url.hostname)) {
      url.protocol = 'https:';
      url.hostname = CANONICAL_HOST;
      url.port = '';
      return Response.redirect(url.toString(), 301);
    }

    if (url.protocol === 'http:' && !isLocal(url.hostname)) {
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }

    if (url.pathname === '/api/discovery') return discovery(request, env);

    if (url.pathname.includes('__next.')) {
      url.pathname = url.pathname.split('/').map(canonical).join('/');
      return env.ASSETS.fetch(new Request(url, request));
    }

    return env.ASSETS.fetch(request);
  },
};

export default worker;
