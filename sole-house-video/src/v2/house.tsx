// House style, taken from solehouse.co: Bodoni Moda 400 in capitals with italic lowercase for emphasis,
// tracked Inter Tight labels, black / ivory / paper, monochrome photography and the site's easings.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, EIO, EZ, F, clamp, lerp, range} from './lib';

export const X0 = 70; // left margin, shared with the demo cards

export const display = (size: number, color: string = C.white): React.CSSProperties => ({
	fontFamily: F.brand,
	fontWeight: 400,
	fontVariationSettings: "'opsz' 96",
	fontSize: size,
	lineHeight: 0.9,
	letterSpacing: '-0.025em',
	textTransform: 'uppercase',
	color,
	whiteSpace: 'nowrap',
});

export const italic = (size: number, color: string = C.white): React.CSSProperties => ({
	fontFamily: F.brand,
	fontStyle: 'italic',
	fontWeight: 400,
	fontVariationSettings: "'opsz' 96",
	fontSize: size,
	lineHeight: 0.95,
	letterSpacing: '-0.02em',
	color,
	whiteSpace: 'nowrap',
});

export const label = (size = 24, color: string = C.grey): React.CSSProperties => ({
	fontFamily: F.sans,
	fontWeight: 500,
	fontSize: size,
	letterSpacing: '0.22em',
	textTransform: 'uppercase',
	color,
	whiteSpace: 'nowrap',
});

/**
 * A line that rises out of its own baseline mask (the site's headline reveal).
 * `at` is when it starts, `out` (optional) when it leaves upward.
 */
export const Line: React.FC<{
	t: number;
	at: number;
	dur?: number;
	out?: number;
	style?: React.CSSProperties;
	children: React.ReactNode;
}> = ({t, at, dur = 0.9, out, style, children}) => {
	const p = EZ(range(t, at, at + dur));
	const o = out === undefined ? 0 : EIO(range(t, out, out + 0.45));
	return (
		<div style={{clipPath: 'inset(-60% -12% -0.22em -12%)', ...style}}>
			<div
				style={{
					transform: `translateY(calc(${(1 - p) * 100}% + ${(1 - p) * 0.3}em)) translateY(${-o * 40}px)`,
					opacity: 1 - o,
					filter: o > 0 ? `blur(${o * 10}px)` : undefined,
				}}
			>
				{children}
			</div>
		</div>
	);
};

/** small tracked label that fades and slides in */
export const Label: React.FC<{t: number; at: number; style?: React.CSSProperties; children: React.ReactNode}> = ({t, at, style, children}) => {
	const p = EZ(range(t, at, at + 0.8));
	return <div style={{...label(), opacity: p, transform: `translateY(${(1 - p) * 16}px)`, ...style}}>{children}</div>;
};

/** hairline that draws from the left */
export const Rule: React.FC<{t: number; at: number; x: number; y: number; w: number; color?: string; dur?: number}> = ({
	t,
	at,
	x,
	y,
	w,
	color = C.line,
	dur = 0.9,
}) => {
	const p = EIO(range(t, at, at + dur));
	return <div style={{position: 'absolute', left: x, top: y, width: w * p, height: 1.5, background: color}} />;
};

/**
 * Full-bleed monochrome photograph with a slow push-in. `zoom` runs [from, to] linearly over `dur`;
 * `shade` darkens it and `top` adds a gradient behind headlines.
 */
export const Photo: React.FC<{
	src: string;
	t: number;
	dur: number;
	zoom?: [number, number];
	pos?: string;
	origin?: string;
	shade?: number;
	top?: number;
	bottom?: number;
	extraScale?: number;
}> = ({src, t, dur, zoom = [1.12, 1.02], pos = '50% 50%', origin = '50% 50%', shade = 0.35, top = 0.75, bottom = 0.4, extraScale = 1}) => {
	const z = lerp(zoom[0], zoom[1], clamp(t / dur)) * extraScale;
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
			<Img
				src={staticFile(`photos/${src}.jpg`)}
				style={{
					width: '100%',
					height: '100%',
					objectFit: 'cover',
					objectPosition: pos,
					transform: `scale(${z})`,
					transformOrigin: origin,
					filter: 'grayscale(1) contrast(1.06)',
				}}
			/>
			<AbsoluteFill style={{background: `rgba(0,0,0,${shade})`}} />
			<AbsoluteFill
				style={{
					background: `linear-gradient(180deg, rgba(0,0,0,${top}) 0%, rgba(0,0,0,${top * 0.55}) 28%, rgba(0,0,0,0) 52%, rgba(0,0,0,0) 70%, rgba(0,0,0,${bottom}) 100%)`,
				}}
			/>
		</AbsoluteFill>
	);
};

/** wipe container: its content is revealed from the bottom edge upward (p 0→1) */
export const WipeUp: React.FC<{p: number; children: React.ReactNode}> = ({p, children}) => (
	<AbsoluteFill style={{clipPath: `inset(${(1 - p) * 100}% 0 0 0)`}}>
		<AbsoluteFill style={{transform: `translateY(${(1 - p) * 260}px)`}}>{children}</AbsoluteFill>
	</AbsoluteFill>
);

/** the four cities from the site, one after another */
export const CITIES = ['New Cairo', 'Riyadh', 'Dubai', 'London'];
export const Cities: React.FC<{t: number; at: number; gap?: number; color?: string; y: number; size?: number}> = ({
	t,
	at,
	gap = 0.14,
	color = C.white,
	y,
	size = 24,
}) => (
	<div style={{position: 'absolute', left: X0, right: X0, top: y, display: 'flex', justifyContent: 'space-between'}}>
		{CITIES.map((c, i) => {
			const p = EZ(range(t, at + i * gap, at + i * gap + 0.8));
			return (
				<div key={c} style={{...label(size, color), opacity: p, transform: `translateY(${(1 - p) * 18}px)`}}>
					{c}
				</div>
			);
		})}
	</div>
);
