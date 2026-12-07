// Single source of truth for timing (seconds). Music is 100 BPM: beat = 0.6s, bar = 2.4s.
// Scenes and the audio track both read from here so cuts, clicks and sounds stay locked.

export const SCENES = {
	hook: {start: 0, dur: 4.8},
	question: {start: 4.8, dur: 3.0},
	reveal: {start: 7.8, dur: 2.4},
	home: {start: 10.2, dur: 1.2},
	services: {start: 11.4, dur: 14.4},
	bento: {start: 25.8, dur: 4.8},
	cta: {start: 30.6, dur: 6.0},
};

export const TOTAL = 36.6;
export const SERVICE_DUR = 2.4;

// ---- Hook (local times) ----
const gaps = Array.from({length: 11}, (_, i) => 0.44 * Math.pow(0.86, i));
export const NOTIF_TIMES = gaps.reduce<number[]>((acc, g) => [...acc, acc[acc.length - 1] + g], [0.02]);
export const HOOK = {
	phrases: [0.25, 1.55, 2.85],
	pillIn: 3.5,
	cursorIn: 3.62,
	click: 4.15,
};

// ---- Question ----
export const QUESTION = {
	vo: 0.2,
	// word onsets relative to vo start (estimated from the read)
	words: [0.0, 0.17, 0.3, 0.45, 0.68, 0.98, 1.22, 1.52, 1.75],
	zoom: 2.42,
};

// ---- Reveal ----
export const REVEAL = {vo: 0.25};

// ---- Home ----
export const HOME = {cursorIn: 0.22, click: 0.78, open: 0.82};

// ---- Services: per-demo click times (local to each 2.4s service) ----
export const SERVICE_CLICKS: number[][] = [
	[1.38], // branding: swatch
	[1.2], // packaging: gloss toggle
	[0.95, 1.08], // social: double tap
	[1.1], // web: add to cart
	[0.75, 1.15, 1.55], // content: grab, drop (snap), export
	[0.7], // ads: toggle
];

// ---- Bento ----
export const BENTO = {phrases: [0.2, 1.15, 2.7], collapse: 4.4};

// ---- CTA ----
export const CTA = {vo1: 0.25, vo2: 1.25, button: 0.9, cursorIn: 1.6, hover: 2.15, click: 2.8};

// ---- Voiceover placement (absolute) ----
export const VO: {file: string; at: number}[] = [
	{file: 'vo_01', at: HOOK.phrases[0]},
	{file: 'vo_02', at: HOOK.phrases[1]},
	{file: 'vo_03', at: HOOK.phrases[2]},
	{file: 'vo_04', at: SCENES.question.start + QUESTION.vo},
	{file: 'vo_05', at: SCENES.reveal.start + REVEAL.vo},
	...[6, 7, 8, 9, 10, 11].map((n, i) => ({
		file: `vo_${String(n).padStart(2, '0')}`,
		at: SCENES.services.start + i * SERVICE_DUR + 0.2,
	})),
	...BENTO.phrases.map((p, i) => ({file: `vo_${12 + i}`, at: SCENES.bento.start + p})),
	{file: 'vo_15', at: SCENES.cta.start + CTA.vo1},
	{file: 'vo_16', at: SCENES.cta.start + CTA.vo2},
];

// ---- SFX ----
export type Sfx = {file: string; at: number; vol?: number; rate?: number};

// lead-in offsets so the audible transient/peak lands on the visual hit
const CLICK_LEAD = 0.007;
const WHOOSH_FAST_PEAK = 0.74;

const click = (at: number, vol = 0.9): Sfx => ({file: 'click_mighty', at: at - CLICK_LEAD, vol});

const buildSfx = (): Sfx[] => {
	const s: Sfx[] = [];
	const pops = ['pop_a', 'pop_b', 'pop_c'];
	NOTIF_TIMES.forEach((t, i) =>
		s.push({file: pops[i % 3], at: t, vol: 0.38 + 0.03 * i, rate: 0.94 + ((i * 7) % 5) * 0.05}),
	);
	s.push(click(HOOK.click));
	s.push({file: 'whoosh_airy', at: HOOK.click - 0.05, vol: 0.7});
	s.push({file: 'boom', at: HOOK.click + 0.42, vol: 0.25, rate: 1.6});

	// question: riser peaks into the reveal
	const rv = SCENES.reveal.start;
	s.push({file: 'riser_cine', at: rv - 2.21, vol: 0.55});
	s.push({file: 'whoosh_fast', at: rv - WHOOSH_FAST_PEAK + 0.04, vol: 0.6});

	// reveal
	s.push({file: 'boom', at: rv, vol: 1});
	s.push({file: 'shimmer', at: rv + 0.05, vol: 0.55});

	// home
	const hm = SCENES.home.start;
	s.push({file: 'pop_b', at: hm + 0.08, vol: 0.35});
	s.push({file: 'pop_c', at: hm + 0.22, vol: 0.3, rate: 1.1});
	s.push(click(hm + HOME.click));
	s.push({file: 'whoosh_airy', at: hm + HOME.open - 0.12, vol: 0.55});

	// services
	SERVICE_CLICKS.forEach((clicks, i) => {
		const st = SCENES.services.start + i * SERVICE_DUR;
		if (i > 0) s.push({file: 'whoosh_fast', at: st - WHOOSH_FAST_PEAK + 0.02, vol: 0.55});
		clicks.forEach((c, k) => s.push(click(st + c, i === 2 ? 0.7 : 0.9 - k * 0.05)));
	});
	const sv = (i: number) => SCENES.services.start + i * SERVICE_DUR;
	s.push({file: 'pop_a', at: sv(0) + 0.72, vol: 0.25, rate: 1.2}); // swatches
	s.push({file: 'shimmer', at: sv(1) + 1.25, vol: 0.3}); // gloss sheen
	s.push({file: 'pop_a', at: sv(2) + 1.12, vol: 0.5}); // heart
	s.push({file: 'success', at: sv(3) + 1.45, vol: 0.55}); // added to cart
	s.push({file: 'pop_b', at: sv(3) + 1.52, vol: 0.35}); // cart badge
	s.push({file: 'click_confirm', at: sv(4) + 1.15, vol: 0.5}); // snap
	s.push({file: 'success', at: sv(4) + 2.08, vol: 0.4, rate: 1.12}); // exported
	s.push({file: 'click_confirm', at: sv(5) + 0.72, vol: 0.55}); // toggle on

	// bento
	const bt = SCENES.bento.start;
	s.push({file: 'whoosh_fast', at: bt - WHOOSH_FAST_PEAK + 0.1, vol: 0.6});
	[0, 1, 2, 3, 4, 5].forEach((i) => s.push({file: 'tap_a', at: bt + 0.18 + i * 0.06, vol: 0.35}));
	s.push({file: 'whoosh_airy', at: bt + BENTO.collapse - 0.05, vol: 0.6});

	// cta
	const ct = SCENES.cta.start;
	s.push({file: 'shimmer', at: ct + 0.05, vol: 0.4});
	s.push({file: 'pop_b', at: ct + CTA.button + 0.05, vol: 0.35});
	s.push(click(ct + CTA.click, 1));
	s.push({file: 'success', at: ct + CTA.click + 0.06, vol: 0.7});
	return s;
};

export const SFX = buildSfx();

// music: bass + drums loops (19.2s, 8 bars). Plays the hook, drops for the question, re-enters on the reveal.
export const MUSIC = {
	hookEnd: SCENES.question.start,
	reenter: SCENES.reveal.start,
	fadeOutStart: TOTAL - 1.2,
};
