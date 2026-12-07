# Sole House — promo video (v4, the house film)

Vertical 9:16, 1080×1920, 60 fps, 42 s. Built in [Remotion](https://remotion.dev) (React → video).
Styled after solehouse.co, so it reads like the brand rather than a tech ad:
- **Photography:** the site's own black-and-white photographs, with slow push-ins.
- **Type:** Bodoni Moda 400 in capitals with italic lowercase for emphasis, and tracked Inter Tight labels.
- **Palette and easing:** the site's palette (black `#000`, ivory `#F3F1EC`, paper `#EEECE7`, ink `#0B0B0B`) and its two easing curves.
- **Copy:** solehouse.co, info@solehouse.co, and "Book a meeting" as the call to action.

## Story

| Time | Scene | Voiceover | Picture |
| --- | --- | --- | --- |
| 0.0 – 2.4 | Hook | "Thinking of starting a business?" | A hand writing at a dark desk |
| 2.4 – 5.3 | | "Want it positioned as a global brand…" | Jet cabin window; New Cairo · Riyadh · Dubai · London |
| 5.3 – 8.4 | | "…but don't know where to start? Start here." | A lone figure walks toward a doorway of light; the cursor clicks the doorway and the camera goes through it |
| 8.4 – 10.8 | Reveal | "Sole House." | The light gives way to the wordmark rising letter by letter; Creative & Branding House / New Cairo, Egypt |
| 10.8 – 16.8 | Manifesto | "We build brands that win. And live. Luxury brands are built differently." | Over the stone meeting room, then a paper page rises: "Luxury brands are built *differently.*", Luxury without borders |
| 16.8 – 19.2 | 01 Strategy | "We win by strategy." | Compass on marble; the cursor drags *Your brand* to Global · Luxury on a positioning map |
| 19.2 – 21.6 | 02 Design | "And design." | On paper: the full stop is dropped into the logo in a design tool |
| 21.6 – 31.2 | 03–06 | "Identity. Websites. Content. Ads." | Each over its photograph from the site, with a real click: swatch fill, add to cart, timeline export, campaign on |
| 31.2 – 36.0 | House | "Everything your brand needs. Under one roof." | The five disciplines as numbered on the site, then five photo columns rise under a drawn roof line |
| 36.0 – 42.0 | CTA | "Sole House dot co." | Logo, solehouse.co; the cursor clicks **Book a meeting**, which fills to "Let's build yours"; info@solehouse.co; the four cities |

Every chapter wipes up over the last one. Music is 100 BPM (bar 2.4 s) and every cut lands on the grid.
All timing lives in `src/v2/timeline.ts`. Scenes, voiceover placement and the sound effects are all read from it.

## Brand assets

- `src/v2/logoData.ts` is the official wordmark (solehouse.co/assets/logo.svg), split into one path per letter.
  `src/v2/Logo.tsx` animates it.
- `public/photos/*.jpg` are the photographs from solehouse.co, converted to greyscale JPEG.
- `src/v2/house.tsx` holds the house style: type tokens, masked line reveals, labels, the photo
  push-in, the wipe, and the cities row.

## Render

```bash
npm install
npx remotion studio                         # preview / scrub
npx remotion render src/index.ts SoleHouseV2 out/v2-raw.mp4 --concurrency=4 --crf=16
scripts/master.sh out/v2-raw.mp4 out/SoleHouse.mp4   # -14 LUFS master for TikTok/Reels
node scripts/stills.mjs /tmp/stills 3.2 8.1 15.9     # review stills at given seconds
```

## Audio

- `public/vo3/vo_01..19.wav` is the voiceover, one phrase per file (placement in `timeline.ts` → `VO`;
  `vo_12` "Packaging" and `vo_13` "Social" are recorded but unused, to match the five disciplines on the site).
  British male read by the ElevenLabs voice "Alistair" (through Higgsfield `text2speech_v2`), generated as one
  take, cleaned up (high-pass, light low-mid warmth, compression, -16 LUFS) and split at the pauses.
  To change a line: regenerate it with the same voice, replace the file, and update `len` and `at` in `VO`.
- `public/sfx2/*` and `public/music2/*` — Epidemic Sound effects and loops licensed per video through
  Higgsfield. **Not committed** (public repo); re-download with Higgsfield's `download_sound_effect`.
  Sound design is kept warm and low: sub booms, soft air whooshes, single clicks and low thumps
  (`boom, boom_sub, whoosh_airy, whoosh_fast, whoosh_bass, riser_cine, click_mighty, tap_a`).
  The music is the loops `bass100` ("Cinematic Bass Pulses, 100 Bpm, D") and `drums100`
  ("Cinematic Bass Pulses, 90 Bpm, C, Drums", resampled to 100 BPM).

## Fonts

Inter, Inter Tight, Instrument Serif and Bodoni Moda (all SIL Open Font License) in `public/fonts`.
The site uses Bodoni Moda (optical size 96) and Inter Tight.
