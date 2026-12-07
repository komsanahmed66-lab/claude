import type React from 'react';
import {Easing, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

export const FPS = 60;
export const W = 1080;
export const H = 1920;

export const useTime = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	return frame / fps;
};

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
/** 0..1 progress of t through [a, b] */
export const range = (t: number, a: number, b: number) => clamp((t - a) / (b - a));

export const E = {
	outExpo: (x: number) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x)),
	inExpo: (x: number) => (x <= 0 ? 0 : Math.pow(2, 10 * x - 10)),
	inOutExpo: (x: number) =>
		x <= 0 ? 0 : x >= 1 ? 1 : x < 0.5 ? Math.pow(2, 20 * x - 10) / 2 : (2 - Math.pow(2, -20 * x + 10)) / 2,
	outCubic: (x: number) => 1 - Math.pow(1 - x, 3),
	inCubic: (x: number) => x * x * x,
	inOutCubic: (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
	outQuint: (x: number) => 1 - Math.pow(1 - x, 5),
	inOutQuint: (x: number) => (x < 0.5 ? 16 * x * x * x * x * x : 1 - Math.pow(-2 * x + 2, 5) / 2),
	outBack: (x: number, s = 1.7) => 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2),
};

type SpringCfg = {damping?: number; stiffness?: number; mass?: number};

/** spring that starts at `start` seconds; 0 before it */
export const sp = (t: number, start: number, cfg: SpringCfg = {}) =>
	spring({
		frame: Math.max(0, (t - start) * FPS),
		fps: FPS,
		config: {damping: 16, stiffness: 150, mass: 1, ...cfg},
	});

/** deterministic pseudo-random in [0,1) */
export const rand = (i: number) => {
	const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
	return x - Math.floor(x);
};

// The brand's own palette (solehouse.co): black, warm ivory, paper and ink.
// "green" is kept as a name for UI success states but is ivory.
export const C = {
	bg: '#000000',
	white: '#F3F1EC',
	grey: '#8E8D89',
	dim: 'rgba(243,241,236,0.55)',
	line: 'rgba(243,241,236,0.15)',
	green: '#F3F1EC',
	logoDot: '#6D6D6D',
	paper: '#EEECE7',
	ink: '#0B0B0B',
	inkMute: '#62615D',
	dimGrey: '#5C5B58',
};

/** the site's easings: cubic-bezier(.16,1,.3,1) and cubic-bezier(.76,0,.24,1) */
export const EZ = Easing.bezier(0.16, 1, 0.3, 1);
export const EIO = Easing.bezier(0.76, 0, 0.24, 1);

// silver sheen used for gradient type, glow rings and chart lines
export const AI_STOPS = ['#FFFFFF', '#8C8C8C', '#F0F0F0', '#5F5F5F', '#FFFFFF'];
export const AI_GRADIENT = `linear-gradient(100deg, ${AI_STOPS.join(', ')})`;
export const AI_CONIC = `conic-gradient(from 0deg, ${[...AI_STOPS, AI_STOPS[0]].join(', ')})`;

export const F = {
	sans: "'Inter Tight', 'Helvetica Neue', sans-serif",
	display: "'Inter Tight', 'Inter', sans-serif",
	text: "'Inter', sans-serif",
	serif: "'Instrument Serif', serif",
	brand: "'Bodoni Moda', serif",
};

/** high-contrast Didone display setting that sits next to the logo */
export const didone = (weight = 600): React.CSSProperties => ({
	fontFamily: F.brand,
	fontWeight: weight,
	fontVariationSettings: "'opsz' 96",
});

export const fontCss = `
@font-face { font-family: 'Inter Tight'; font-weight: 100 900; src: url('${staticFile('fonts/InterTightVar-latin.woff2')}') format('woff2'); }
@font-face { font-family: 'Inter'; font-weight: 100 900; src: url('${staticFile('fonts/InterVar-latin.woff2')}') format('woff2'); }
@font-face { font-family: 'Instrument Serif'; font-style: normal; src: url('${staticFile('fonts/InstrumentSerif-Regular.woff2')}') format('woff2'); }
@font-face { font-family: 'Instrument Serif'; font-style: italic; src: url('${staticFile('fonts/InstrumentSerif-Italic.woff2')}') format('woff2'); }
@font-face { font-family: 'Bodoni Moda'; font-style: normal; font-weight: 100 900; src: url('${staticFile('fonts/BodoniModa-Regular.woff2')}') format('woff2'); }
@font-face { font-family: 'Bodoni Moda'; font-style: italic; font-weight: 100 900; src: url('${staticFile('fonts/BodoniModa-Italic.woff2')}') format('woff2'); }
`;

/** standard blur-rise reveal; p is 0..1 */
export const rise = (p: number, dist = 60, blur = 18) => ({
	opacity: clamp(p * 1.4),
	transform: `translateY(${(1 - p) * dist}px)`,
	filter: `blur(${(1 - clamp(p)) * blur}px)`,
});

export const fmtInt = (n: number) => Math.round(n).toLocaleString('en-US');
export const fmtK = (n: number) => (n >= 10000 ? `${(n / 1000).toFixed(1)}K` : fmtInt(n));
