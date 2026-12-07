import React from 'react';
import {C, E, clamp, range} from './lib';
import {LOGO_BOUNDS as B, LOGO_DOT as DOT, LOGO_FLIP_H, LOGO_LETTERS} from './logoData';

export const LOGO_ASPECT = B.h / B.w;
const PAD = 14; // logo units around each letter so hairlines never touch the clip edge

/** path-local coordinates (potrace: 10x units, y up) from logo units */
const toLocal = (x: number, y: number) => ({x: x * 10, y: (LOGO_FLIP_H - y) * 10});

/**
 * The Sole House logo (traced from the brand file). Letters rise from behind a baseline mask one by one,
 * then the grey full stop drops in. With no timing props it renders static.
 */
export const Logo: React.FC<{
	width: number;
	t?: number;
	start?: number;
	stagger?: number;
	dotAt?: number;
	color?: string;
	dotColor?: string;
	sweepAt?: number;
	hideDot?: boolean;
	/** how far the full stop falls in from (1 = default drop, 0 = pops in place) */
	dotDrop?: number;
}> = ({width, t = 99, start = -99, stagger = 0.065, dotAt, color = C.white, dotColor = C.logoDot, sweepAt, hideDot, dotDrop = 1}) => {
	const s = width / B.w;
	const height = B.h * s;
	const dotT = dotAt ?? start + 0.95;
	const dotP = range(t, dotT, dotT + 0.42);
	const dotScale = dotP <= 0 ? 0 : E.outBack(dotP, 2.6);
	const ring = range(t, dotT + 0.05, dotT + 0.65);
	const sweep = sweepAt === undefined ? -1 : range(t, sweepAt, sweepAt + 0.9);
	// sweep band travels left→right across the whole mark, in logo units
	const bandX = B.x - 900 + (B.w + 1800) * E.inOutCubic(clamp(sweep));
	const g1 = toLocal(bandX - 520, B.y);
	const g2 = toLocal(bandX + 520, B.y + B.h);

	return (
		<div style={{position: 'relative', width, height}}>
			{LOGO_LETTERS.map((L, i) => {
				const [x0, y0, x1, y1] = L.box;
				const bx = x0 - PAD;
				const by = y0 - PAD;
				const bw = x1 - x0 + PAD * 2;
				const bh = y1 - y0 + PAD * 2;
				const st = start + i * stagger + L.line * 0.05;
				const p = E.outExpo(range(t, st, st + 0.85));
				const gid = `lg-${i}-${Math.round(width)}`;
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: (bx - B.x) * s,
							top: (by - B.y) * s,
							width: bw * s,
							height: bh * s,
							overflow: 'hidden',
						}}
					>
						<svg
							width={bw * s}
							height={bh * s}
							viewBox={`${bx} ${by} ${bw} ${bh}`}
							style={{
								display: 'block',
								transform: `translateY(${(1 - p) * bh * s * 1.02}px)`,
								filter: p < 1 ? `blur(${(1 - p) * 6}px)` : undefined,
								overflow: 'visible',
							}}
						>
							{sweep > 0 && sweep < 1 && (
								<defs>
									<linearGradient id={gid} gradientUnits="userSpaceOnUse" x1={g1.x} y1={g1.y} x2={g2.x} y2={g2.y}>
										<stop offset="0" stopColor="#fff" stopOpacity={0} />
										<stop offset="0.5" stopColor="#fff" stopOpacity={1} />
										<stop offset="1" stopColor="#fff" stopOpacity={0} />
									</linearGradient>
								</defs>
							)}
							<g transform={`translate(0,${LOGO_FLIP_H}) scale(0.1,-0.1)`}>
								<path d={L.d} fill={color} />
								{sweep > 0 && sweep < 1 && (
									<path d={L.d} fill={`url(#${gid})`} style={{filter: 'drop-shadow(0 0 60px rgba(255,255,255,0.9))'}} />
								)}
							</g>
						</svg>
					</div>
				);
			})}
			{!hideDot && dotScale > 0 && (
				<>
					<div
						style={{
							position: 'absolute',
							left: (DOT.cx - DOT.r - B.x) * s,
							top: (DOT.cy - DOT.r - B.y) * s,
							width: DOT.r * 2 * s,
							height: DOT.r * 2 * s,
							borderRadius: '50%',
							background: dotColor,
							transform: `translateY(${(1 - clamp(dotP * 2.2)) * -600 * s * dotDrop}px) scale(${dotScale})`,
						}}
					/>
					{ring > 0 && ring < 1 && (
						<div
							style={{
								position: 'absolute',
								left: (DOT.cx - B.x) * s - 60,
								top: (DOT.cy - B.y) * s - 60,
								width: 120,
								height: 120,
								borderRadius: '50%',
								border: `2px solid ${color}`,
								transform: `scale(${0.1 + E.outCubic(ring) * 1.1})`,
								opacity: (1 - ring) * 0.7,
							}}
						/>
					)}
				</>
			)}
		</div>
	);
};

/** where the dot sits, in px, for a logo of the given width (relative to the logo's top-left) */
export const logoDotPos = (width: number) => {
	const s = width / B.w;
	return {x: (DOT.cx - B.x) * s, y: (DOT.cy - B.y) * s, r: DOT.r * s};
};
