import React from 'react';
import {C, EZ, clamp, range} from './lib';
import {LOGO_BOUNDS as B, LOGO_DOT as DOT, LOGO_LETTERS} from './logoData';

export const LOGO_ASPECT = B.h / B.w;
const PAD = 8; // logo units around each letter so hairlines never touch the clip edge

/**
 * The official Sole House wordmark. Letters rise from behind their own baseline mask one by one,
 * then the grey full stop settles in. With no timing props it renders static.
 */
export const Logo: React.FC<{
	width: number;
	t?: number;
	start?: number;
	stagger?: number;
	/** seconds each letter takes to rise */
	letterDur?: number;
	dotAt?: number;
	color?: string;
	dotColor?: string;
	sweepAt?: number;
	hideDot?: boolean;
	/** how far the full stop falls in from (1 = default drop, 0 = fades in place) */
	dotDrop?: number;
}> = ({width, t = 99, start = -99, stagger = 0.07, letterDur = 1.1, dotAt, color = C.white, dotColor = C.logoDot, sweepAt, hideDot, dotDrop = 1}) => {
	const s = width / B.w;
	const height = B.h * s;
	const dotT = dotAt ?? start + 1.1;
	const dotP = EZ(range(t, dotT, dotT + 0.7));
	const sweep = sweepAt === undefined ? -1 : range(t, sweepAt, sweepAt + 1.3);
	// soft light band travels left→right across the whole mark, in logo units
	const bandX = B.x - 500 + (B.w + 1000) * EZ(clamp(sweep));

	return (
		<div style={{position: 'relative', width, height}}>
			{LOGO_LETTERS.map((L, i) => {
				const [x0, y0, x1, y1] = L.box;
				const bx = x0 - PAD;
				const by = y0 - PAD;
				const bw = x1 - x0 + PAD * 2;
				const bh = y1 - y0 + PAD * 2;
				const st = start + i * stagger + L.line * 0.08;
				const p = EZ(range(t, st, st + letterDur));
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
							style={{display: 'block', transform: `translateY(${(1 - p) * bh * s * 1.04}px)`, overflow: 'visible'}}
						>
							{sweep > 0 && sweep < 1 && (
								<defs>
									<linearGradient id={gid} gradientUnits="userSpaceOnUse" x1={bandX - 300} y1={B.y} x2={bandX + 300} y2={B.y + B.h}>
										<stop offset="0" stopColor="#fff" stopOpacity={0} />
										<stop offset="0.5" stopColor="#fff" stopOpacity={0.95} />
										<stop offset="1" stopColor="#fff" stopOpacity={0} />
									</linearGradient>
								</defs>
							)}
							<path d={L.d} fill={color} />
							{sweep > 0 && sweep < 1 && <path d={L.d} fill={`url(#${gid})`} />}
						</svg>
					</div>
				);
			})}
			{!hideDot && dotP > 0 && (
				<div
					style={{
						position: 'absolute',
						left: (DOT.cx - DOT.r - B.x) * s,
						top: (DOT.cy - DOT.r - B.y) * s,
						width: DOT.r * 2 * s,
						height: DOT.r * 2 * s,
						borderRadius: '50%',
						background: dotColor,
						opacity: clamp(dotP * 1.6),
						transform: `translateY(${(1 - dotP) * -160 * s * dotDrop}px)`,
					}}
				/>
			)}
		</div>
	);
};

/** where the dot sits, in px, for a logo of the given width (relative to the logo's top-left) */
export const logoDotPos = (width: number) => {
	const s = width / B.w;
	return {x: (DOT.cx - B.x) * s, y: (DOT.cy - B.y) * s, r: DOT.r * s};
};
