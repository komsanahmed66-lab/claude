// Cloudflare Worker in front of the static site. It runs for page requests
// (see run_worker_first in wrangler.jsonc); images and the build's static
// files are served straight from the assets without it.
//
// 1. One address for search engines: www.housebrace.com and the Worker's
//    *.workers.dev addresses serve the same site, so they redirect
//    permanently to https://housebrace.com, keeping the path.
//
// 2. Next.js's prefetch files have names containing characters such as "!"
//    and "$" (e.g. /__next.!KGVuKQ.txt, …services.$d$slug.__PAGE__.txt).
//    Cloudflare's asset server redirects any other spelling of them ("%21",
//    a bare "$") to its own, and a client or proxy that re-spells the URL
//    turns that into an endless redirect. Asking the asset server for its
//    own spelling (each path segment as encodeURIComponent writes it) serves
//    the file directly.
const CANONICAL_HOST = 'housebrace.com';
const ALIAS_HOST = /^(?:www\.housebrace\.com|[^.]+\.[^.]+\.workers\.dev)$/i;

const canonical = (segment) => {
  try {
    return encodeURIComponent(decodeURIComponent(segment));
  } catch {
    return segment;
  }
};

const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (ALIAS_HOST.test(url.hostname)) {
      url.protocol = 'https:';
      url.hostname = CANONICAL_HOST;
      url.port = '';
      return Response.redirect(url.toString(), 301);
    }

    if (url.pathname.includes('__next.')) {
      url.pathname = url.pathname.split('/').map(canonical).join('/');
      return env.ASSETS.fetch(new Request(url, request));
    }

    return env.ASSETS.fetch(request);
  },
};

export default worker;
