// Single source of truth for timing (seconds). Music is 100 BPM: beat = 0.6s, bar = 2.4s.
// Scenes and the audio track both read from here so cuts, clicks and sounds stay locked.
// Voice: one ElevenLabs read (British male), split into 19 phrase clips in public/vo3.

export const SERVICE_DUR = 2.4; // one bar per service
/** demos are authored on a 2.4s clock and play at their own speed */
export const DEMO_SPEED = 2.4 / SERVICE_DUR;
/** each frame is wiped in over the one before, which keeps playing underneath for this long */
export const WIPE = 0.55;

export const SCENES = {
	hook: {start: 0, dur: 8.4},
	reveal: {start: 8.4, dur: 2.4},
	manifesto: {start: 10.8, dur: 6.0},
	strategy: {start: 16.8, dur: 2.4},
	design: {start: 19.2, dur: 2.4},
	services: {start: 21.6, dur: 4 * SERVICE_DUR},
	house: {start: 31.2, dur: 4.8},
	cta: {start: 36.0, dur: 6.0},
};

export const TOTAL = SCENES.cta.start + SCENES.cta.dur;

// ---- voice clips: absolute start, clip length (s) and word onsets inside the clip ----
// clips carry 50ms of pre-roll, so the first word starts ~0.04s in.
export const VO = [
	{file: 'vo_01', at: 0.25, len: 2.01, words: [0.04, 0.45, 0.66, 1.25, 1.38]}, // Thinking of starting a business?
	{file: 'vo_02', at: 2.55, len: 2.85, words: [0.04, 0.26, 0.48, 0.88, 1.0, 1.16, 1.5]}, // Want it positioned as a global brand...
	{file: 'vo_03', at: 5.5, len: 1.79, words: [0.04, 0.18, 0.44, 0.66, 0.86, 1.12]}, // but don't know where to start?
	{file: 'vo_04', at: 7.35, len: 1.1, words: [0.04, 0.42]}, // Start here.
	{file: 'vo_05', at: 8.7, len: 1.09, words: [0.04, 0.4]}, // Sole House.
	{file: 'vo_06', at: 10.95, len: 2.14, words: [0.04, 0.17, 0.38, 0.82, 1.26]}, // We build brands that win.
	{file: 'vo_07', at: 13.2, len: 0.95, words: [0.04, 0.3]}, // And live.
	{file: 'vo_08', at: 14.4, len: 2.44, words: [0.04, 0.5, 0.95, 1.15, 1.54]}, // Luxury brands are built differently.
	{file: 'vo_09', at: 16.85, len: 1.73, words: [0.04, 0.25, 0.8, 1.02]}, // We win by strategy.
	{file: 'vo_10', at: 19.3, len: 1.13, words: [0.04, 0.36]}, // And design.
	// Identity / Websites / Content / Ads, the disciplines on solehouse.co (vo_12 Packaging and vo_13 Social are unused)
	...[
		{file: 'vo_11', len: 1.06},
		{file: 'vo_14', len: 0.98},
		{file: 'vo_15', len: 0.86},
		{file: 'vo_16', len: 0.84},
	].map((v, i) => ({...v, at: SCENES.services.start + i * SERVICE_DUR + 0.1, words: [0.04]})),
	{file: 'vo_17', at: 31.35, len: 2.19, words: [0.04, 0.36, 0.84, 1.3]}, // Everything your brand needs.
	{file: 'vo_18', at: 33.75, len: 1.35, words: [0.04, 0.35, 0.6]}, // Under one roof.
	{file: 'vo_19', at: 36.4, len: 1.43, words: [0.04, 0.32, 0.68, 0.98]}, // Sole House dot co.
];

const clip = (n: number) => {
	const v = VO.find((c) => c.file === `vo_${String(n).padStart(2, '0')}`);
	if (!v) throw new Error(`no clip ${n}`);
	return v;
};
/** absolute time of word w in clip n (clip number as in the file name) */
export const word = (n: number, w: number) => clip(n).at + clip(n).words[w];
/** same, relative to a scene start */
export const wordIn = (scene: keyof typeof SCENES, n: number, w: number) => word(n, w) - SCENES[scene].start;

// ---- Hook (absolute == local): four shots from the site's photography ----
export const HOOK = {
	shots: [0, 2.4, 5.3] as const, // desk, jet, hall (the hall runs to the end of the hook)
	l1: [word(1, 0), word(1, 2), word(1, 4)], // THINKING OF / STARTING A / business?
	l2: [word(2, 0), word(2, 2), word(2, 5)], // WANT IT / POSITIONED AS A / global brand?
	cities: word(2, 6) - 0.1,
	l3: [word(3, 0), word(3, 3)], // BUT DON'T KNOW / where to start?
	l3out: 7.05,
	l4: [word(4, 0), word(4, 1)], // START / here.
	cursorIn: 7.35,
	click: 7.98, // the cursor clicks the doorway of light
	dive: [8.0, 8.4] as [number, number],
};
/** the doorway in hero-hall.jpg, in screen px with cover-fit at 50% 50% */
export const DOOR = {x: 528, y: 1418};

// ---- Reveal (local) ----
export const REVEAL = {white: [0, 0.65] as [number, number], logo: 0.3, dot: 1.45, labels: 1.15, sweep: 1.55, out: 2.15};

// ---- Manifesto (local) ----
export const MANI = {
	we: wordIn('manifesto', 6, 0),
	brands: wordIn('manifesto', 6, 2),
	win: wordIn('manifesto', 6, 4),
	live: wordIn('manifesto', 7, 1),
	curtain: [3.15, 3.75] as [number, number],
	luxury: wordIn('manifesto', 8, 0),
	are: wordIn('manifesto', 8, 1),
	built: wordIn('manifesto', 8, 3),
	differently: wordIn('manifesto', 8, 4),
};

// ---- Strategy / Design (local) ----
export const STRAT = {cursorIn: 0.45, grab: 1.0, release: 1.7};
export const DESIGN = {cursorIn: 0.35, drop: 1.2, invert: 1.5};
/** headline timing inside a frame: line 1 with the first word, line 2 with the key word */
export const PILLAR_WORDS = {
	strategy: [wordIn('strategy', 9, 0), wordIn('strategy', 9, 3)],
	design: [wordIn('design', 10, 0), wordIn('design', 10, 1)],
};

// ---- Services: per-demo click times on the demo's own 2.4s clock ----
export const SERVICE_CLICKS: number[][] = [
	[1.38], // identity: swatch
	[1.1], // websites: add to cart
	[0.75, 1.15, 1.55], // content: grab, drop (snap), export
	[0.7], // ads: toggle
];

// ---- House: everything under one roof (local) ----
export const HOUSE = {
	l: [wordIn('house', 17, 0), wordIn('house', 17, 1), wordIn('house', 17, 3)], // EVERYTHING / YOUR BRAND / needs.
	rows: 0.35,
	swap: 2.3,
	under: [wordIn('house', 18, 0), wordIn('house', 18, 1)], // UNDER / one roof.
	columns: 2.45,
	roof: 2.95,
	out: 4.45,
};

// ---- CTA (local) ----
export const CTA = {
	logo: 0.1,
	dot: 1.15,
	sweep: 1.6,
	url: wordIn('cta', 19, 2) - 0.05,
	button: 1.75,
	cursorIn: 2.0,
	hover: 2.45,
	click: 2.95,
	contact: 3.35,
	end: 6.0,
};

// ---- SFX: warm and low only. No shimmer, chimes, pops or typing. ----
export type Sfx = {file: string; at: number; vol?: number; rate?: number; dur?: number};

// measured onsets/peaks so the audible hit lands on the picture
const PEAK = {whoosh_airy: 0.26, whoosh_fast: 0.73, whoosh_bass: 1.38, riser_cine: 2.2, boom_sub: 1.16, boom: 0.11};
const at = (file: keyof typeof PEAK, hit: number, vol: number, rate = 1): Sfx => ({file, at: hit - PEAK[file] / rate, vol, rate});
const click = (t: number, vol = 0.6): Sfx => ({file: 'click_mighty', at: t - 0.007, vol});
const thump = (t: number, vol = 0.3, rate = 0.85): Sfx => ({file: 'tap_a', at: t, vol, rate});

const buildSfx = (): Sfx[] => {
	const s: Sfx[] = [];

	// hook: soft air on each photo cut, the click on the doorway, then the dive into the light
	s.push(at('whoosh_airy', HOOK.shots[1], 0.32, 0.8));
	s.push(at('whoosh_airy', HOOK.shots[2], 0.32, 0.8));
	s.push(click(HOOK.click, 0.55));
	s.push(thump(HOOK.click + 0.01, 0.35, 0.75));
	const rv = SCENES.reveal.start;
	s.push(at('riser_cine', rv, 0.42));
	s.push(at('whoosh_bass', HOOK.dive[1] - 0.05, 0.45));

	// reveal: one deep, warm hit as the light gives way to the logo
	s.push(at('boom', rv + 0.02, 0.75, 0.8));
	s.push(at('boom_sub', rv + 0.1, 0.55));
	s.push(thump(rv + REVEAL.dot + 0.25, 0.22, 0.7));

	// manifesto
	const mf = SCENES.manifesto.start;
	s.push(at('whoosh_fast', mf, 0.3, 0.9));
	s.push(at('boom_sub', mf + MANI.win + 0.05, 0.45));
	s.push(at('whoosh_airy', mf + MANI.live + 0.1, 0.25, 0.75));
	s.push(at('whoosh_bass', mf + MANI.curtain[0] + 0.35, 0.4));

	// every frame from here wipes up over the last one
	const wipe = (t0: number, vol = 0.32) => s.push(at('whoosh_fast', t0 + 0.28, vol, 0.95));

	// strategy: grab the brand dot, drag it to global luxury, let go
	const st = SCENES.strategy.start;
	wipe(st);
	s.push(click(st + STRAT.grab, 0.55));
	s.push(click(st + STRAT.release, 0.45));
	s.push(thump(st + STRAT.release + 0.01, 0.35));

	// design: the full stop is dropped into the logo, then the artboard inverts
	const dg = SCENES.design.start;
	wipe(dg);
	s.push(click(dg + DESIGN.drop, 0.55));
	s.push(thump(dg + DESIGN.drop + 0.01, 0.3));
	s.push(at('whoosh_airy', dg + DESIGN.invert + 0.2, 0.22, 0.75));

	// services (demo clock → real time)
	const sv = (i: number, demoT: number) => SCENES.services.start + i * SERVICE_DUR + demoT / DEMO_SPEED;
	SERVICE_CLICKS.forEach((clicks, i) => {
		wipe(SCENES.services.start + i * SERVICE_DUR);
		clicks.forEach((c, k) => s.push(click(sv(i, c), 0.55 - k * 0.05)));
	});
	s.push(at('whoosh_airy', sv(0, 1.62), 0.22, 0.75)); // ivory fill wipes across the mark
	s.push(thump(sv(1, 1.5), 0.3)); // added to cart
	s.push(thump(sv(2, 1.15), 0.25)); // clip snaps
	s.push(thump(sv(3, 0.72), 0.3)); // campaign on

	// house: list, then the five columns rise under one roof
	const hs = SCENES.house.start;
	wipe(hs, 0.3);
	[0, 1, 2, 3, 4].forEach((i) => s.push(thump(hs + HOUSE.rows + 0.1 + i * 0.12, 0.14, 0.8)));
	s.push(at('whoosh_bass', hs + HOUSE.columns + 0.35, 0.45));
	s.push(at('boom_sub', hs + HOUSE.roof + 0.45, 0.35));

	// cta
	const ct = SCENES.cta.start;
	s.push(at('boom_sub', ct + 0.7, 0.4));
	s.push(click(ct + CTA.click, 0.7));
	s.push(thump(ct + CTA.click + 0.01, 0.4, 0.8));
	return s;
};

export const SFX = buildSfx();

// music: bass + drums loops (19.2s, 8 bars). Plays under the hook, drops out for the click on the door,
// re-enters on the logo reveal and runs to the end.
export const MUSIC = {
	hookEnd: HOOK.click,
	reenter: SCENES.reveal.start,
	fadeOutStart: TOTAL - 1.6,
};
