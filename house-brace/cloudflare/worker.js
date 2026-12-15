// Cloudflare Worker in front of the static site, run only for Next.js's
// prefetch files (see run_worker_first in wrangler.jsonc).
//
// Their names contain "!" (e.g. /__next.!KGVuKQ.txt). When a request spells
// it "%21", Cloudflare's asset server redirects to the "!" spelling, and some
// clients send that back as "%21" again: an endless redirect. Asking the asset
// server for the "!" spelling directly serves the file instead.
const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);
    url.pathname = url.pathname.replace(/%21/gi, '!');
    return env.ASSETS.fetch(new Request(url, request));
  },
};

export default worker;
