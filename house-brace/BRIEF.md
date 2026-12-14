# House Brace — website brief for Claude Code

Paste this whole file into Claude Code as your first message, in an empty project folder that also contains the `assets/` and `copy/` folders from this kit.

---

## What to build

A one-page luxury website for **House Brace**, a private concierge in Egypt, at **housebrace.com**.

- Audience: Gulf VIPs first, then Europe. Most visitors arrive from Instagram on a phone, so design mobile-first and make every section look perfect at 390 px wide.
- Three languages: **English (default), Arabic, French**, with a small language switcher in the header (EN · ع · FR). Arabic must be fully right-to-left (`dir="rtl"`, mirrored layouts), not just translated text.
- Goal of the site: get the visitor to message us on WhatsApp. Every section should lead there.
- Tone: quiet, exclusive, minimal. Not for everyone: we take few guests, and each one feels at home, as if a trusted friend in Egypt arranges everything. Never write "for everyone" or mass-market wording. Very little text. Large photography, generous space.

## Tech

- Next.js (App Router) + TypeScript + Tailwind CSS, static export.
- Routes: `/` (English), `/ar` (Arabic), `/fr` (French). One component tree, text from `copy/copy-en.md`, `copy/copy-ar.md`, `copy/copy-fr.md` (turn these into a typed dictionary).
- `next/image` for every photo, lazy-loaded, AVIF/WebP. Target Lighthouse 95+ on mobile.
- Deploy on Vercel. Then connect the domain: in Vercel add `housebrace.com` and `www.housebrace.com`, and in Spaceship → Domains → housebrace.com → DNS add the records Vercel shows (an A record `@` → 76.76.21.21 and a CNAME `www` → cname.vercel-dns.com). Do not touch the existing MX/email records for Spacemail.

## Brand

| Token | Value |
|---|---|
| Deep green (main background) | `#04130E` |
| Paper (light sections) | `#F6F5F2` |
| White text | `#FFFFFF` |
| Muted grey (labels) | `#8A9590` |
| Hairlines on dark | `rgba(255,255,255,.18)` |
| Hairlines on light | `rgba(4,19,14,.14)` |

Fonts (Google Fonts):
- Headings: **Bodoni Moda** 400, with ONE word per heading in *italic* as the accent (e.g. "Private *Jets*", "You dream. *We arrange.*").
- Labels and body: **Jost** 300/400. Labels are UPPERCASE, 13–15 px, letter-spacing 0.3em.
- Arabic headings: **Amiri** 400. Arabic body/labels: **IBM Plex Sans Arabic** 300/400. In Arabic: no letter-spacing, no uppercase, no italics, line-height 1.5+.

Signature details:
- A thin 1 px frame inset ~24 px from the edge of the hero and the closing section.
- Numbered services: "N° 01", "N° 02"… in small grey labels.
- No icons, no emoji, no gradients except dark photo scrims, no rounded cards, no shadows.
- Motion: slow fades and 12 px rises on scroll (respect `prefers-reduced-motion`). Nothing bouncy.

Logo files in `assets/logo/`:
- `house-brace-logo-white.png` (script wordmark) for the hero and dark sections.
- `house-brace-logo-green.png` for light sections.
- `house-brace-monogram-white.png` / `-green.png` (HB monogram) for the header, favicon and footer.

## Page structure (same order as our company profile)

1. **Header** (sticky, transparent over hero, deep green after scroll): monogram left, language switcher + "Contact us" right.
2. **Hero**: full-screen deep green, wordmark logo centered, label "Private concierge · Egypt" below, monogram top-right. Optional slow fade-in.
3. **Manifesto** (paper background): monogram, "For the few who expect *everything.*", hairline, "One house · One call · No limits".
4. **About us** (paper): photo `arrival-maybach-jet.jpg` on one side (full height), on the other the eyebrow "Your private friend in Egypt", the headline "Not for *everyone.*" and the three short paragraphs from `copy/` (few guests by choice; celebrities, artists and VIPs who feel at home; your trusted friend in Egypt, anything, anytime, complete discretion).
5. **Your personal host** (green): "You dream. *We arrange.*" + two short lines: "With you" (from landing to farewell) and "Your SOS" (one call or one message away, 24/7, handled in minutes).
6. **Index** (green): "Everything, *handled.*" with the 8 services as a numbered list linking to each section.
7. **Services**, one block each, alternating photo left/right (mirrored in Arabic). Each: N° number, title, hairline, 3 short lines, photo(s):
   - 01 Private Jets — `private-jet.jpg`
   - 02 Helicopters — `helicopter.jpg`
   - 03 Private Chauffeurs — `rolls-royce-night.jpg` + `s-class-night.jpg`
   - 04 Convoys — `convoy-g-class.jpg` + `convoy-maybach-yacht.jpg` + `convoy-chauffeurs.jpg` (for events and delegations)
   - 05 Hotels & Villas — `villa.jpg` (full-width with title over a dark scrim)
   - 06 Yachts — `yacht.jpg` + `yacht-deck.jpg`
   - 07 The Desert — `desert-buggies-parked.jpg` + `desert-horses.jpg` + `desert-buggies-sunset.jpg` (three in a row; stacked on mobile)
   - 08 After Dark — `after-dark-interior.jpg`
8. **Choose your journey** (paper): six options in a 3×2 grid (1 column on mobile), Roman numerals I–VI (Arabic: ١–٦). Each card opens WhatsApp with a prefilled message, e.g. `https://wa.me/201019232727?text=Hello%20House%20Brace%2C%20I%27m%20interested%20in%3A%20El%20Gouna`. Prefill in the page's language.
   - I Discover Egypt · II El Gouna · III Hurghada · IV North Coast · V Events · VI Made to Measure
9. **Closing / contact** (green, framed): large monogram, "Contact us", then email, Instagram and both WhatsApp numbers as links.
10. **Floating WhatsApp button** bottom corner on mobile (bottom-left in Arabic): a small round deep-green button with a thin white ring and the word "WhatsApp" — no green WhatsApp logo.

All exact text, in all three languages, is in `copy/`.

## Contact details (use exactly)

- Email: `concierge@housebrace.com` → `mailto:`
- WhatsApp 1: +20 101 923 2727 → `https://wa.me/201019232727`
- WhatsApp 2: +20 101 120 2164 → `https://wa.me/201011202164`
- Instagram: @housebrace → `https://instagram.com/housebrace`

## SEO and sharing

- Title: "House Brace — Private Concierge in Egypt". Arabic: "هاوس بريس — كونسيرج خاص في مصر". French: "House Brace — Conciergerie privée en Égypte".
- Meta description (EN): "Private jets, helicopters, chauffeurs, convoys, hotels and villas, yachts and the desert. One call, no limits."
- `hreflang` links between `/`, `/ar`, `/fr`. Open Graph image: deep green with the white wordmark, 1200×630 (generate it).
- Favicon and Apple touch icon from the white monogram on deep green.

## Rules

- Do not add sections, claims, prices, testimonials, client names or partner logos that aren't in `copy/`. We will add real ones later.
- Do not use any photo that isn't in `assets/photos/`. The licence plates in the convoy photos are already hidden; keep it that way.
- Keep text exactly as written in `copy/`; ask before rewording.
- Before you finish: run the site, check every section at 390 px, 768 px and 1440 px in all three languages, check RTL mirroring in Arabic, click every WhatsApp/email/Instagram link, and run Lighthouse. Fix everything you find before telling me it's done.

## Known gap

The photos are temporary (sourced online, not taken in Egypt). Structure the image imports so we can swap in our own shoot later by replacing files with the same names.
