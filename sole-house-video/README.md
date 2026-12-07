# Sole House — promo video (v2)

Vertical 9:16, 1080×1920, 60 fps, ~37 s. Built in [Remotion](https://remotion.dev) (React → video).

## Story

| Time | Scene | What happens |
| --- | --- | --- |
| 0.0 – 4.8 | Hook | Notification storm from 5 freelancers, "5 freelancers. 5 group chats. 0 progress." Cursor hits **Clear All**, everything collapses into a point of light |
| 4.8 – 7.8 | Question | "What if your whole brand lived under *one roof?*" then zoom through the type |
| 7.8 – 10.2 | Reveal | Boom + flash, wordmark assembles inside an iridescent glow ring |
| 10.2 – 11.4 | Home | Six service "apps" pop onto a home screen; cursor opens Branding |
| 11.4 – 25.8 | Services | Six 2.4 s whip-cut demos, each with a real click: logo colour swap, 3D box Matte→Gloss, double-tap like + follower count, Add to cart → order, timeline drag + export, campaign toggle → ROAS chart |
| 25.8 – 30.6 | Bento | All six demos fly into an Apple-style bento grid: "One team. One point of contact. Everything covered." |
| 30.6 – 36.6 | CTA | Wordmark, "Your brand, under one roof.", cursor clicks **Start your project** → "Let's talk" + handle and email |

Music is 100 BPM (beat 0.6 s, bar 2.4 s) and every cut lands on the grid. All timing lives in
`src/v2/timeline.ts` — scenes and the audio track both read from it.

## Render

```bash
npm install
npx remotion studio                         # preview / scrub
npx remotion render src/index.ts SoleHouseV2 out/v2-raw.mp4 --concurrency=4 --crf=16
scripts/master.sh out/v2-raw.mp4 out/SoleHouse.mp4   # -14 LUFS master for TikTok/Reels
node scripts/stills.mjs /tmp/stills 3.2 8.1 15.9     # review stills at given seconds
```

## Audio

- `public/vo2/vo_01..16.wav` — voiceover, one phrase per file (placement in `timeline.ts` → `VO`).
  Current take is a scratch read from the open-source Kokoro TTS model (voice `af_heart`).
  To upgrade: generate the same 16 phrases with ElevenLabs (Higgsfield `elevenlabs_v4`), drop them in with
  the same names, update `VO_LEN` in `SoleHouseV2.tsx`, and nudge phrase times if a read runs longer.
- `public/sfx2/*` and `public/music2/*` — Epidemic Sound effects and loops licensed per video through
  Higgsfield. **Not committed** (public repo); re-download with Higgsfield's `download_sound_effect`.
  Files used: `click_mighty, click_confirm, tap_a, pop_a/b/c, pop_msg, whoosh_airy, whoosh_fast, whoosh_clean,
  whoosh_bass, riser_short, riser_cine, boom, boom_sub, shimmer, success, typing` and the loops
  `bass100` ("Cinematic Bass Pulses, 100 Bpm, D") + `drums100` ("Cinematic Bass Pulses, 90 Bpm, C, Drums",
  resampled to 100 BPM).

## Fonts

Inter, Inter Tight, Instrument Serif and Bodoni Moda (all SIL Open Font License) in `public/fonts`.
