// Single source of truth for timing (seconds). Music is 100 BPM: beat = 0.6s, bar = 2.4s.
// Scenes and the audio track both read from here so cuts, clicks and sounds stay locked.
// Voice: one ElevenLabs read (British male), split into 19 phrase clips in public/vo3.

export const SERVICE_DUR = 1.8; // three beats per service
/** demos were authored on a 2.4s clock; they play 1.33x faster to fit 1.8s */
export const DEMO_SPEED = 2.4 / SERVICE_DUR;

export const SCENES = {
	hook: {start: 0, dur: 8.4},
	reveal: {start: 8.4, dur: 2.4},
	manifesto: {start: 10.8, dur: 6.0},
	strategy: {start: 16.8, dur: 2.4},
	design: {start: 19.2, dur: 2.4},
	services: {start: 21.6, dur: 6 * SERVICE_DUR},
	bento: {start: 32.4, dur: 4.8},
	cta: {start: 37.2, dur: 6.0},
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
	...['Identity', 'Packaging', 'Social', 'Websites', 'Content', 'Ads'].map((_, i) => ({
		file: `vo_${String(11 + i).padStart(2, '0')}`,
		at: SCENES.services.start + i * SERVICE_DUR + 0.1,
		len: [1.06, 0.94, 0.87, 0.98, 0.86, 0.84][i],
		words: [0.04],
	})),
	{file: 'vo_17', at: 32.55, len: 2.19, words: [0.04, 0.36, 0.84, 1.3]}, // Everything your brand needs.
	{file: 'vo_18', at: 34.95, len: 1.35, words: [0.04, 0.35, 0.6]}, // Under one roof.
	{file: 'vo_19', at: 37.6, len: 1.43, words: [0.04, 0.32, 0.68, 0.98]}, // Sole House dot co.
];

/** absolute time of word w in clip n (1-based clip number) */
export const word = (n: number, w: number) => VO[n - 1].at + VO[n - 1].words[w];
/** same, relative to a scene start */
export const wordIn = (scene: keyof typeof SCENES, n: number, w: number) => word(n, w) - SCENES[scene].start;

// ---- Hook (absolute == local) ----
export const HOOK = {
	barIn: 0.05,
	type1: [0.45, 1.85] as [number, number],
	selectAll: 2.48,
	type2: [2.72, 4.15] as [number, number],
	enter: 4.6,
	chips: 4.72,
	collapse: 7.12,
	button: 7.36,
	cursorIn: 7.5,
	hover: 7.98,
	click: 8.32,
};
const chipGaps = Array.from({length: 15}, (_, i) => 0.2 * Math.pow(0.88, i));
export const CHIP_TIMES = chipGaps.reduce<number[]>((acc, g) => [...acc, acc[acc.length - 1] + g], [HOOK.chips]);

// ---- Reveal (local) ----
export const REVEAL = {logo: 0.05, dot: 1.4, sweep: 1.75, sub: 1.55};

// ---- Manifesto (local) ----
export const MANI = {
	win: wordIn('manifesto', 6, 4),
	live: wordIn('manifesto', 7, 1),
	swap: 3.5,
	differently: wordIn('manifesto', 8, 4),
};

// ---- Strategy (local) ----
export const STRAT = {cursorIn: 0.45, grab: 1.0, release: 1.7};
// ---- Design (local) ----
export const DESIGN = {cursorIn: 0.35, drop: 1.2, invert: 1.5};

// ---- Services: per-demo click times on the demo's own 2.4s clock ----
export const SERVICE_CLICKS: number[][] = [
	[1.38], // branding: swatch
	[1.2], // packaging: gloss toggle
	[0.95, 1.08], // social: double tap
	[1.1], // web: add to cart
	[0.75, 1.15, 1.55], // content: grab, drop (snap), export
	[0.7], // ads: toggle
];

// ---- Bento (local) ----
export const BENTO = {phrases: [0.1, 2.5], collapse: 4.42};

// ---- CTA (local) ----
export const CTA = {logo: 0.05, dot: 0.78, sweep: 1.05, url: wordIn('cta', 19, 2) - 0.05, button: 1.75, cursorIn: 2.2, hover: 2.7, click: 3.25, end: 6.0};

// ---- SFX ----
export type Sfx = {file: string; at: number; vol?: number; rate?: number; dur?: number};

// lead-in offsets so the audible transient/peak lands on the visual hit
const CLICK_LEAD = 0.007;
const WHOOSH_FAST_PEAK = 0.74;

const click = (at: number, vol = 0.9): Sfx => ({file: 'click_mighty', at: at - CLICK_LEAD, vol});
const whip = (cutAt: number, vol = 0.55): Sfx => ({file: 'whoosh_fast', at: cutAt - WHOOSH_FAST_PEAK + 0.02, vol});

const buildSfx = (): Sfx[] => {
	const s: Sfx[] = [];

	// hook: search bar, typing, the enter key, then a storm of questions
	s.push({file: 'shimmer', at: HOOK.barIn, vol: 0.22, rate: 1.2});
	s.push({file: 'typing', at: HOOK.type1[0], vol: 0.5, dur: HOOK.type1[1] - HOOK.type1[0] + 0.05});
	s.push({file: 'click_confirm', at: HOOK.selectAll, vol: 0.3, rate: 1.3});
	s.push({file: 'whoosh_clean', at: 2.55, vol: 0.3});
	s.push({file: 'typing', at: HOOK.type2[0], vol: 0.5, dur: HOOK.type2[1] - HOOK.type2[0] + 0.05});
	s.push(click(HOOK.enter, 0.85));
	s.push({file: 'whoosh_bass', at: HOOK.enter + 0.02, vol: 0.35});
	const pops = ['pop_a', 'pop_b', 'pop_c', 'pop_msg'];
	CHIP_TIMES.forEach((t, i) => s.push({file: pops[i % 4], at: t, vol: 0.3 + 0.025 * i, rate: 0.9 + ((i * 7) % 6) * 0.05}));
	s.push({file: 'whoosh_airy', at: HOOK.collapse - 0.08, vol: 0.65});
	s.push({file: 'pop_b', at: HOOK.button + 0.04, vol: 0.4, rate: 0.85});
	const rv = SCENES.reveal.start;
	s.push({file: 'riser_cine', at: rv - 2.21, vol: 0.5});
	s.push(click(HOOK.click, 1));
	s.push(whip(rv, 0.5));

	// reveal: boom on the flash, a soft tick when the full stop lands
	s.push({file: 'boom', at: rv, vol: 1});
	s.push({file: 'shimmer', at: rv + 0.05, vol: 0.5});
	s.push({file: 'click_confirm', at: rv + REVEAL.dot + 0.02, vol: 0.6});
	s.push({file: 'pop_a', at: rv + REVEAL.dot + 0.04, vol: 0.3, rate: 0.7});

	// manifesto
	const mf = SCENES.manifesto.start;
	s.push(whip(mf, 0.4));
	s.push({file: 'boom_sub', at: mf + MANI.win - 0.01, vol: 0.75});
	s.push({file: 'boom', at: mf + MANI.win - 0.01, vol: 0.3, rate: 1.5});
	s.push({file: 'whoosh_clean', at: mf + MANI.live - 0.25, vol: 0.45});
	s.push({file: 'shimmer', at: mf + MANI.live, vol: 0.3});
	s.push(whip(mf + MANI.swap + 0.1, 0.45));
	Array.from({length: 12}).forEach((_, i) => s.push({file: 'tap_a', at: mf + MANI.differently + 0.02 + i * 0.045, vol: 0.18 + i * 0.01, rate: 0.9 + (i % 4) * 0.08}));
	s.push({file: 'shimmer', at: mf + MANI.differently + 0.5, vol: 0.3});

	// strategy: grab the brand dot, drag it to global luxury, snap
	const st = SCENES.strategy.start;
	s.push(whip(st, 0.55));
	s.push({file: 'pop_c', at: st + 0.45, vol: 0.25});
	s.push(click(st + STRAT.grab, 0.85));
	s.push({file: 'whoosh_clean', at: st + STRAT.grab + 0.08, vol: 0.3, rate: 1.2});
	s.push({file: 'click_confirm', at: st + STRAT.release, vol: 0.6});
	s.push({file: 'success', at: st + STRAT.release + 0.05, vol: 0.45});

	// design: the full stop is dropped into the logo, then the artboard inverts
	const dg = SCENES.design.start;
	s.push(whip(dg, 0.55));
	s.push(click(dg + DESIGN.drop, 0.9));
	s.push({file: 'pop_b', at: dg + DESIGN.drop + 0.03, vol: 0.35, rate: 0.8});
	s.push({file: 'whoosh_airy', at: dg + DESIGN.invert - 0.1, vol: 0.4});
	s.push({file: 'shimmer', at: dg + DESIGN.invert + 0.05, vol: 0.3});

	// services (demo clock → real time)
	const sv = (i: number, demoT: number) => SCENES.services.start + i * SERVICE_DUR + demoT / DEMO_SPEED;
	SERVICE_CLICKS.forEach((clicks, i) => {
		s.push(whip(SCENES.services.start + i * SERVICE_DUR, 0.5));
		clicks.forEach((c, k) => s.push(click(sv(i, c), i === 2 ? 0.7 : 0.9 - k * 0.05)));
	});
	s.push({file: 'pop_a', at: sv(0, 0.72), vol: 0.22, rate: 1.2}); // swatches
	s.push({file: 'whoosh_airy', at: sv(0, 1.4), vol: 0.3, rate: 1.3}); // invert wipe
	s.push({file: 'shimmer', at: sv(1, 1.25), vol: 0.3}); // gloss sheen
	s.push({file: 'pop_a', at: sv(2, 1.12), vol: 0.5}); // heart
	s.push({file: 'success', at: sv(3, 1.45), vol: 0.5}); // added to cart
	s.push({file: 'pop_b', at: sv(3, 1.52), vol: 0.3}); // cart badge
	s.push({file: 'click_confirm', at: sv(4, 1.15), vol: 0.5}); // snap
	s.push({file: 'success', at: sv(4, 2.08), vol: 0.35, rate: 1.12}); // exported
	s.push({file: 'click_confirm', at: sv(5, 0.72), vol: 0.55}); // toggle on

	// bento
	const bt = SCENES.bento.start;
	s.push(whip(bt, 0.6));
	[0, 1, 2, 3, 4, 5].forEach((i) => s.push({file: 'tap_a', at: bt + 0.18 + i * 0.06, vol: 0.32}));
	s.push({file: 'whoosh_clean', at: bt + BENTO.phrases[1] - 0.2, vol: 0.3});
	s.push({file: 'whoosh_airy', at: bt + BENTO.collapse - 0.05, vol: 0.6});

	// cta
	const ct = SCENES.cta.start;
	s.push({file: 'shimmer', at: ct + 0.05, vol: 0.4});
	s.push({file: 'click_confirm', at: ct + CTA.dot + 0.02, vol: 0.55});
	s.push({file: 'pop_b', at: ct + CTA.button + 0.05, vol: 0.35});
	s.push(click(ct + CTA.click, 1));
	s.push({file: 'success', at: ct + CTA.click + 0.06, vol: 0.65});
	return s;
};

export const SFX = buildSfx();

// music: bass + drums loops (19.2s, 8 bars). Plays under the hook, drops out for "Start here.",
// re-enters on the logo reveal and runs to the end.
export const MUSIC = {
	hookEnd: HOOK.collapse + 0.1,
	reenter: SCENES.reveal.start,
	fadeOutStart: TOTAL - 1.4,
};
