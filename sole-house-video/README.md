# Sole House — promo video (v3, black & white)

Vertical 9:16, 1080×1920, 60 fps, 43.2 s. Built in [Remotion](https://remotion.dev) (React → video).
Strictly monochrome, built around the real Sole House wordmark. Site: **solehouse.co**, contact: **info@solehouse.co**.

## Story

| Time | Scene | Voiceover | What happens |
| --- | --- | --- | --- |
| 0.0 – 8.4 | Hook | "Thinking of starting a business? Want it positioned as a global brand… but don't know where to start? Start here." | A search bar types *how to start a business*, selects it and retypes *how to build a global brand*; Return fires 16 question chips ("Logo?", "Pricing?", "Where do I start?") around a wireframe globe; the camera shakes, everything collapses, the cursor clicks **Start here →** and the screen blows out to white |
| 8.4 – 10.8 | Reveal | "Sole House." | The wordmark's letters rise one by one, the grey full stop drops in, a silver light sweep and halo; SOLEHOUSE.CO |
| 10.8 – 16.8 | Manifesto | "We build brands that win. And live. Luxury brands are built differently." | **WIN.** slams in, **& LIVE.** wipes in; then "Luxury brands are built *differently.*" with the letters flying in |
| 16.8 – 19.2 | 01 Strategy | "We win by strategy." | Positioning map: the cursor drags *Your brand* from Local · Mass to **Global · Luxury**; it snaps and the quadrant lights up |
| 19.2 – 21.6 | 02 Design | "And design." | Design tool: the cursor carries the full stop and drops it into the logo, then the artboard inverts to ivory |
| 21.6 – 32.4 | 03–08 Services | "Identity. Packaging. Social. Websites. Content. Ads." | Six 1.8 s whip-cut demos, each with a real click: swatch fill, box finish, double-tap like, add to cart, timeline export, campaign toggle |
| 32.4 – 37.2 | Bento | "Everything your brand needs. Under one roof." | All the demos fly into an Apple-style bento grid |
| 37.2 – 43.2 | CTA | "Sole House dot co." | Logo, solehouse.co; the cursor clicks **Start your project** and it turns into "Let's talk" with info@solehouse.co |

Music is 100 BPM (beat 0.6 s, bar 2.4 s) and every cut lands on the grid. All timing lives in
`src/v2/timeline.ts`. Scenes, voiceover placement and the SFX track are all read from it.

## Logo

`src/v2/logoData.ts` is the stacked SOLE / HOUSE. wordmark traced from the brand file with potrace,
one SVG path per letter, plus the grey full stop. `src/v2/Logo.tsx` animates it: letters rise from
behind a mask, the dot drops in, and there's an optional light sweep. It renders static when given no timing props.

## Render

```bash
npm install
npx remotion studio                         # preview / scrub
npx remotion render src/index.ts SoleHouseV2 out/v2-raw.mp4 --concurrency=4 --crf=16
scripts/master.sh out/v2-raw.mp4 out/SoleHouse.mp4   # -14 LUFS master for TikTok/Reels
node scripts/stills.mjs /tmp/stills 3.2 8.1 15.9     # review stills at given seconds
```

## Audio

- `public/vo3/vo_01..19.wav` is the voiceover, one phrase per file (placement in `timeline.ts` → `VO`).
  British male read by the ElevenLabs voice "Alistair" (through Higgsfield `text2speech_v2`), generated as one
  take, cleaned up (high-pass, light low-mid warmth, compression, -16 LUFS) and split at the pauses.
  To change a line: regenerate it with the same voice, replace the file, and update `len` and `at` in `VO`.
- `public/sfx2/*` and `public/music2/*` — Epidemic Sound effects and loops licensed per video through
  Higgsfield. **Not committed** (public repo); re-download with Higgsfield's `download_sound_effect`.
  Files used: `click_mighty, click_confirm, tap_a, pop_a/b/c, pop_msg, whoosh_airy, whoosh_fast, whoosh_clean,
  whoosh_bass, riser_short, riser_cine, boom, boom_sub, shimmer, success, typing` and the loops
  `bass100` ("Cinematic Bass Pulses, 100 Bpm, D") + `drums100` ("Cinematic Bass Pulses, 90 Bpm, C, Drums",
  resampled to 100 BPM).

## Fonts

Inter, Inter Tight, Instrument Serif and Bodoni Moda (all SIL Open Font License) in `public/fonts`.
