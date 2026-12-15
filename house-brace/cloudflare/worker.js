// Cloudflare Worker in front of the static site, run only for Next.js's
// prefetch files (see run_worker_first in wrangler.jsonc).
//
// Their names contain characters such as "!" and "$"
// (e.g. /__next.!KGVuKQ.txt, …services.$d$slug.__PAGE__.txt). Cloudflare's
// asset server redirects any other spelling of them ("%21", a bare "$") to
// its own, and a client or proxy that re-spells the URL turns that into an
// endless redirect. Asking the asset server for its own spelling (each path
// segment as encodeURIComponent writes it) serves the file directly.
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
    url.pathname = url.pathname.split('/').map(canonical).join('/');
    return env.ASSETS.fetch(new Request(url, request));
  },
};

export default worker;
