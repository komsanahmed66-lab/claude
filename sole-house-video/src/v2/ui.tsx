import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {AI_CONIC, AI_GRADIENT, C, E, clamp, lerp, range, useTime} from './lib';

// ---------- background ----------

export const Backdrop: React.FC<{intensity?: number; hue?: number}> = ({intensity = 1, hue = 0}) => {
	const t = useTime();
	const blob = (x: number, y: number, r: number, color: string) => (
		<div
			style={{
				position: 'absolute',
				left: x - r,
				top: y - r,
				width: r * 2,
				height: r * 2,
				borderRadius: '50%',
				background: `radial-gradient(circle, ${color} 0%, transparent 65%)`,
				opacity: intensity,
			}}
		/>
	);
	return (
		<AbsoluteFill style={{background: C.bg, overflow: 'hidden', filter: hue ? `hue-rotate(${hue}deg)` : undefined}}>
			{blob(260 + Math.sin(t * 0.5) * 120, 420 + Math.cos(t * 0.4) * 90, 700, 'rgba(255,255,255,0.07)')}
			{blob(860 + Math.cos(t * 0.45) * 110, 1300 + Math.sin(t * 0.35) * 140, 760, 'rgba(255,255,255,0.045)')}
			{blob(540 + Math.sin(t * 0.3) * 160, 1800, 600, 'rgba(255,255,255,0.035)')}
		</AbsoluteFill>
	);
};

export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.07}) => {
	const frame = useCurrentFrame();
	const ox = Math.floor(((Math.sin(frame * 91.7) + 1) / 2) * 384);
	const oy = Math.floor(((Math.cos(frame * 53.3) + 1) / 2) * 384);
	return (
		<AbsoluteFill
			style={{
				backgroundImage: `url(${staticFile('noise.png')})`,
				backgroundPosition: `${ox}px ${oy}px`,
				opacity,
				mixBlendMode: 'overlay',
				pointerEvents: 'none',
			}}
		/>
	);
};

export const Vignette: React.FC<{strength?: number}> = ({strength = 0.65}) => (
	<AbsoluteFill
		style={{
			background: `radial-gradient(ellipse 85% 70% at 50% 45%, transparent 60%, rgba(0,0,0,${strength}) 100%)`,
			pointerEvents: 'none',
		}}
	/>
);

// ---------- gradient type & glow ----------

export const GradientText: React.FC<{children: React.ReactNode; style?: React.CSSProperties; shift?: number}> = ({
	children,
	style,
	shift = 0,
}) => (
	<span
		style={{
			backgroundImage: AI_GRADIENT,
			backgroundSize: '200% 100%',
			backgroundPosition: `${shift % 100}% 50%`,
			WebkitBackgroundClip: 'text',
			backgroundClip: 'text',
			color: 'transparent',
			...style,
		}}
	>
		{children}
	</span>
);

/** Apple-Intelligence style ring glow */
export const GlowRing: React.FC<{
	x: number;
	y: number;
	size: number;
	opacity?: number;
	thickness?: number;
	blur?: number;
	rotate?: number;
	/** how far (in % of size) the ring fades out past its outer edge */
	falloff?: number;
}> = ({x, y, size, opacity = 1, thickness = 0.12, blur = 50, rotate = 0, falloff = 16}) => {
	const inner = 50 - thickness * 100;
	const edge = Math.min(4, thickness * 50);
	return (
		<div
			style={{
				position: 'absolute',
				left: x - size / 2,
				top: y - size / 2,
				width: size,
				height: size,
				borderRadius: '50%',
				background: AI_CONIC,
				transform: `rotate(${rotate}deg)`,
				WebkitMaskImage: `radial-gradient(circle, transparent ${inner}%, black ${inner + edge}%, black 50%, transparent ${50 + falloff}%)`,
				maskImage: `radial-gradient(circle, transparent ${inner}%, black ${inner + edge}%, black 50%, transparent ${50 + falloff}%)`,
				filter: `blur(${blur}px)`,
				opacity,
			}}
		/>
	);
};

// ---------- glass ----------

export const glass = (radius = 48, strength = 1): React.CSSProperties => ({
	borderRadius: radius,
	background: `linear-gradient(180deg, rgba(255,255,255,${0.11 * strength}) 0%, rgba(255,255,255,${0.04 * strength}) 100%)`,
	border: `1.5px solid rgba(255,255,255,${0.14 * strength})`,
	boxShadow: `inset 0 1.5px 0 rgba(255,255,255,${0.22 * strength}), 0 40px 90px rgba(0,0,0,0.55)`,
});

// ---------- cursor ----------

export type CursorKey = {t: number; x: number; y: number};

export const pointAt = (keys: CursorKey[], t: number) => {
	if (t <= keys[0].t) return {x: keys[0].x, y: keys[0].y};
	for (let i = 0; i < keys.length - 1; i++) {
		const a = keys[i];
		const b = keys[i + 1];
		if (t <= b.t) {
			const p = E.inOutCubic(range(t, a.t, b.t));
			// gentle arc perpendicular to travel for a hand-moved feel
			const dx = b.x - a.x;
			const dy = b.y - a.y;
			const arc = Math.sin(p * Math.PI) * 0.12;
			return {x: lerp(a.x, b.x, p) - dy * arc, y: lerp(a.y, b.y, p) + dx * arc};
		}
	}
	const l = keys[keys.length - 1];
	return {x: l.x, y: l.y};
};

const Arrow: React.FC<{size: number}> = ({size}) => (
	<svg width={size * 0.72} height={size} viewBox="0 0 20 28" style={{overflow: 'visible'}}>
		<path
			d="M1.5 1.5 L1.5 22.5 L6.8 17.4 L10.3 25.8 L13.6 24.4 L10.1 16.2 L17.2 16.2 Z"
			fill="#0A0A0A"
			stroke="#FFFFFF"
			strokeWidth={1.7}
			strokeLinejoin="round"
		/>
	</svg>
);

export const Cursor: React.FC<{
	keys: CursorKey[];
	clicks?: number[];
	t: number;
	show?: [number, number];
	size?: number;
}> = ({keys, clicks = [], t, show = [-1, 999], size = 64}) => {
	const vis = clamp(range(t, show[0], show[0] + 0.15)) * (1 - range(t, show[1] - 0.2, show[1]));
	if (vis <= 0) return null;
	const {x, y} = pointAt(keys, t);
	let press = 0;
	let ripple: {p: number; x: number; y: number} | null = null;
	for (const c of clicks) {
		if (t >= c - 0.07 && t <= c + 0.16) {
			press = t < c ? range(t, c - 0.07, c) : 1 - range(t, c, c + 0.16);
		}
		if (t >= c && t <= c + 0.5) ripple = {p: range(t, c, c + 0.5), ...pointAt(keys, c)};
	}
	// trailing ghosts read as motion blur when the cursor travels fast
	const ghosts = [0.012, 0.024, 0.036].map((d) => pointAt(keys, t - d));
	const speed = Math.hypot(ghosts[2].x - x, ghosts[2].y - y);
	return (
		<>
			{ripple && (
				<div
					style={{
						position: 'absolute',
						left: ripple.x - 70,
						top: ripple.y - 70,
						width: 140,
						height: 140,
						borderRadius: '50%',
						border: '3px solid rgba(255,255,255,0.9)',
						transform: `scale(${0.15 + E.outCubic(ripple.p) * 0.85})`,
						opacity: (1 - ripple.p) * 0.8 * vis,
					}}
				/>
			)}
			{speed > 12 &&
				ghosts.map((g, i) => (
					<div
						key={i}
						style={{position: 'absolute', left: g.x, top: g.y, opacity: vis * 0.22 * (1 - i * 0.3)}}
					>
						<Arrow size={size} />
					</div>
				))}
			<div
				style={{
					position: 'absolute',
					left: x,
					top: y,
					opacity: vis,
					transform: `scale(${1 - press * 0.16})`,
					transformOrigin: '0 0',
					filter: 'drop-shadow(0 8px 14px rgba(0,0,0,0.5))',
				}}
			>
				<Arrow size={size} />
			</div>
		</>
	);
};

/** 0..1 press depth for a button clicked at time c */
export const pressAt = (t: number, clicks: number[]) => {
	for (const c of clicks) {
		if (t >= c - 0.07 && t <= c + 0.2) return t < c ? range(t, c - 0.07, c) : 1 - range(t, c, c + 0.2);
	}
	return 0;
};

// ---------- glyphs ----------

export type GlyphName =
	| 'pen'
	| 'play'
	| 'chart'
	| 'box'
	| 'globe'
	| 'text'
	| 'camera'
	| 'heart'
	| 'cart'
	| 'spark'
	| 'megaphone'
	| 'check'
	| 'x'
	| 'arrow'
	| 'lock'
	| 'search'
	| 'target'
	| 'layers';

const glyphPaths: Record<GlyphName, React.ReactNode> = {
	pen: (
		<>
			<path d="M12 3 20 11 12 21 4 11z" />
			<path d="M12 3v18M8 11h8" />
		</>
	),
	play: (
		<>
			<rect x="3" y="4" width="18" height="16" rx="3" />
			<path d="M10 9v6l5-3z" />
		</>
	),
	chart: (
		<>
			<path d="M4 19h16" />
			<path d="M5 15l4-4 3 3 6-7" />
			<path d="M15 7h3v3" />
		</>
	),
	box: (
		<>
			<path d="M3 8 12 4l9 4-9 4-9-4z" />
			<path d="M3 8v9l9 4 9-4V8M12 12v9" />
		</>
	),
	globe: (
		<>
			<circle cx="12" cy="12" r="8.5" />
			<path d="M3.5 12h17M12 3.5c2.6 2.6 2.6 14.4 0 17M12 3.5c-2.6 2.6-2.6 14.4 0 17" />
		</>
	),
	text: (
		<>
			<path d="M5 6h14M12 6v13M9 19h6" />
		</>
	),
	camera: (
		<>
			<rect x="3" y="7" width="18" height="13" rx="3" />
			<path d="M8 7l1.5-3h5L16 7" />
			<circle cx="12" cy="13.5" r="3.5" />
		</>
	),
	heart: <path d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.6 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z" />,
	cart: (
		<>
			<path d="M3 4h2.5l2.2 11h10.6l2-8H6.4" />
			<circle cx="9" cy="19" r="1.4" />
			<circle cx="17" cy="19" r="1.4" />
		</>
	),
	spark: <path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z" />,
	megaphone: (
		<>
			<path d="M3 10v4a1 1 0 0 0 1 1h2l1 5h2l-1-5h1l9 4V6l-9 4H4a1 1 0 0 0-1 1z" />
		</>
	),
	check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
	x: <path d="M6 6l12 12M18 6 6 18" />,
	arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
	lock: (
		<>
			<rect x="5" y="11" width="14" height="9" rx="2" />
			<path d="M8 11V8a4 4 0 0 1 8 0v3" />
		</>
	),
	search: (
		<>
			<circle cx="10.5" cy="10.5" r="6.5" />
			<path d="M15.5 15.5 21 21" />
		</>
	),
	target: (
		<>
			<circle cx="12" cy="12" r="8.5" />
			<circle cx="12" cy="12" r="4.5" />
			<circle cx="12" cy="12" r="1" />
		</>
	),
	layers: (
		<>
			<path d="M12 3 21 8l-9 5-9-5z" />
			<path d="M3 12.5l9 5 9-5M3 16.5l9 5 9-5" />
		</>
	),
};

export const Glyph: React.FC<{name: GlyphName; size?: number; color?: string; stroke?: number; draw?: number}> = ({
	name,
	size = 48,
	color = '#fff',
	stroke = 1.8,
	draw = 1,
}) => (
	<svg
		width={size}
		height={size}
		viewBox="0 0 24 24"
		style={{color, display: 'block'}}
		fill="none"
		stroke="currentColor"
		strokeWidth={stroke}
		strokeLinecap="round"
		strokeLinejoin="round"
		strokeDasharray={100}
		strokeDashoffset={(1 - draw) * 100}
	>
		{glyphPaths[name]}
	</svg>
);

/** iOS-style app icon square */
export const AppIcon: React.FC<{size: number; colors: [string, string]; glyph: GlyphName; radius?: number}> = ({
	size,
	colors,
	glyph,
	radius,
}) => (
	<div
		style={{
			width: size,
			height: size,
			borderRadius: radius ?? size * 0.24,
			background: `linear-gradient(145deg, ${colors[0]}, ${colors[1]})`,
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			border: '1.5px solid rgba(255,255,255,0.16)',
			boxShadow: `inset 0 2px 0 rgba(255,255,255,0.22), 0 ${size * 0.12}px ${size * 0.3}px rgba(0,0,0,0.45)`,
			flexShrink: 0,
		}}
	>
		<Glyph name={glyph} size={size * 0.52} stroke={2} />
	</div>
);
