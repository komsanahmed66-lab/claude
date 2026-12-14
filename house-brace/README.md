# House Brace — housebrace.com

One-page site in English (`/`), Arabic (`/ar`, right-to-left) and French (`/fr`).
Next.js App Router, TypeScript and Tailwind, exported as static files to `out/`.

## Commands

```bash
npm install
npm run dev      # local site at http://localhost:3000
npm run build    # photos, copy check, then the static export in out/
npm start        # serve out/ at http://localhost:3000
npm run lint
```

`npm run build` runs two steps first:

- `npm run images` turns everything in `assets/photos` and `assets/logo` into
  AVIF and WebP files in `public/img/`, and makes the favicon, the Apple touch
  icon and the share image (`public/og-image.jpg`). Unchanged files are skipped.
- `npm run check:copy` stops the build if the text on the page differs from
  `copy/copy-en.md`, `copy/copy-ar.md` or `copy/copy-fr.md`.

## Replacing photos

Put the new photo in `assets/photos/` under the same file name (for example
`villa.jpg`) and build again. Sizes, formats and cache-safe file names are
handled for you. Which photo goes in which section is set in
`src/content/media.ts`.

## Changing text

The text lives in `copy/*.md` and is typed into `src/content/en.ts`, `ar.ts`
and `fr.ts`. Change both, then build: the copy check tells you about any
mismatch. Contact details are in `src/content/site.ts`.

## Deploying

Vercel project root directory: `house-brace`, framework preset Next.js. Vercel
runs `npm run build` and picks up the static export by itself. `vercel.json`
sets long caching for `/img/` and basic security headers.

Domains in Vercel: `housebrace.com` and `www.housebrace.com`.
DNS at Spaceship (Domains → housebrace.com → DNS), add only:

| Type  | Host  | Value                  |
| ----- | ----- | ---------------------- |
| A     | `@`   | `76.76.21.21`          |
| CNAME | `www` | `cname.vercel-dns.com` |

Leave the MX and other Spacemail records as they are.
