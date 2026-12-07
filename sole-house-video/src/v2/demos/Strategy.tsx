import React from 'react';
import {C, E, F, clamp, range, sp} from '../lib';
import {STRAT} from '../timeline';
import {Cursor, CursorKey, Glyph, pointAt} from '../ui';

// positioning map inside the 940x1060 card
const PL = {x: 80, y: 170, w: 780, h: 690};
const CX = PL.x + PL.w / 2;
const CY = PL.y + PL.h / 2;
const START = {x: 250, y: 740};
const END = {x: 715, y: 300};
const TIP = {x: 10, y: 12}; // cursor tip offset from the dot centre while dragging

const RIVALS = [
	{x: 170, y: 610},
	{x: 300, y: 650},
	{x: 360, y: 540},
	{x: 400, y: 780},
	{x: 560, y: 700},
	{x: 650, y: 800},
	{x: 220, y: 430},
	{x: 520, y: 590},
];

const KEYS: CursorKey[] = [
	{t: STRAT.cursorIn, x: 860, y: 1150},
	{t: STRAT.grab - 0.05, x: START.x + TIP.x, y: START.y + TIP.y},
	{t: STRAT.grab + 0.02, x: START.x + TIP.x, y: START.y + TIP.y},
	{t: STRAT.release - 0.08, x: END.x + TIP.x, y: END.y + TIP.y},
	{t: STRAT.release, x: END.x + TIP.x, y: END.y + TIP.y},
	{t: 2.4, x: END.x + 130, y: END.y + 300},
];

const AxisLabel: React.FC<{x: number; y: number; text: string; align?: 'left' | 'right' | 'center'; o: number}> = ({x, y, text, align = 'center', o}) => (
	<div
		style={{
			position: 'absolute',
			left: align === 'center' ? x - 150 : align === 'left' ? x : x - 300,
			top: y,
			width: align === 'center' ? 300 : 300,
			textAlign: align,
			fontFamily: F.text,
			fontWeight: 600,
			fontSize: 22,
			letterSpacing: '0.24em',
			color: C.grey,
			opacity: o,
		}}
	>
		{text}
	</div>
);

export const StrategyDemo: React.FC<{t: number; cursor?: boolean}> = ({t, cursor = true}) => {
	const ui = E.outExpo(range(t, 0.02, 0.4));
	const axis = E.inOutCubic(range(t, 0.08, 0.55));
	const labels = range(t, 0.35, 0.6);
	const dragging = t >= STRAT.grab && t < STRAT.release;
	const placed = t >= STRAT.release;
	const cur = pointAt(KEYS, t);
	const dot = dragging ? {x: cur.x - TIP.x, y: cur.y - TIP.y} : placed ? END : START;
	const grab = sp(t, STRAT.grab, {damping: 12, stiffness: 300});
	const snap = sp(t, STRAT.release, {damping: 9, stiffness: 260});
	const dotScale = placed ? 1 + (1 - snap) * 0.35 : 1 + (dragging ? grab * 0.25 : 0);
	const dotIn = sp(t, 0.5, {damping: 12, stiffness: 220});
	const quad = E.outCubic(range(t, STRAT.release, STRAT.release + 0.4));
	const pulses = [0, 0.22].map((d) => range(t, STRAT.release + d, STRAT.release + d + 0.7));
	const guide = E.outCubic(range(t, STRAT.release + 0.05, STRAT.release + 0.35));

	return (
		<div style={{position: 'absolute', inset: 0, opacity: ui}}>
			<div style={{position: 'absolute', left: 54, top: 50, fontFamily: F.display, fontWeight: 700, fontSize: 40, letterSpacing: '-0.02em', color: C.white}}>Positioning map</div>
			<div style={{position: 'absolute', right: 54, top: 60, fontFamily: F.text, fontSize: 26, color: C.grey}}>Brand strategy</div>

			{/* winning quadrant */}
			<div
				style={{
					position: 'absolute',
					left: CX,
					top: PL.y,
					width: PL.w / 2,
					height: PL.h / 2,
					borderRadius: 24,
					background: 'radial-gradient(circle at 70% 30%, rgba(255,255,255,0.16), rgba(255,255,255,0.03) 70%)',
					border: '1.5px solid rgba(255,255,255,0.25)',
					opacity: quad,
				}}
			/>

			<svg width={940} height={1060} style={{position: 'absolute', inset: 0}}>
				<g stroke="rgba(255,255,255,0.35)" strokeWidth={2} fill="none">
					<path d={`M${CX - (PL.w / 2) * axis} ${CY} H${CX + (PL.w / 2) * axis}`} />
					<path d={`M${CX} ${CY - (PL.h / 2) * axis} V${CY + (PL.h / 2) * axis}`} />
				</g>
				{placed && (
					<g stroke="rgba(255,255,255,0.6)" strokeWidth={2} strokeDasharray="8 10" fill="none" opacity={guide}>
						<path d={`M${END.x} ${END.y} V${END.y + (CY - END.y) * guide}`} />
						<path d={`M${END.x} ${END.y} H${END.x - (END.x - CX) * guide}`} />
					</g>
				)}
			</svg>
			<AxisLabel x={PL.x} y={CY + 16} text="LOCAL" align="left" o={labels} />
			<AxisLabel x={PL.x + PL.w} y={CY + 16} text="GLOBAL" align="right" o={labels} />
			<AxisLabel x={CX} y={PL.y - 40} text="LUXURY" o={labels} />
			<AxisLabel x={CX} y={PL.y + PL.h + 14} text="MASS" o={labels} />

			{RIVALS.map((r, i) => {
				const p = sp(t, 0.32 + i * 0.04, {damping: 12, stiffness: 260});
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: r.x - 13,
							top: r.y - 13,
							width: 26,
							height: 26,
							borderRadius: '50%',
							background: '#5A5A5A',
							border: '2px solid rgba(255,255,255,0.15)',
							transform: `scale(${p})`,
						}}
					/>
				);
			})}

			{/* your brand */}
			{pulses.map((p, i) =>
				p > 0 && p < 1 ? (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: END.x - 80,
							top: END.y - 80,
							width: 160,
							height: 160,
							borderRadius: '50%',
							border: '3px solid rgba(255,255,255,0.85)',
							transform: `scale(${0.2 + E.outCubic(p) * 1.1})`,
							opacity: 1 - p,
						}}
					/>
				) : null,
			)}
			<div
				style={{
					position: 'absolute',
					left: dot.x - 26,
					top: dot.y - 26,
					width: 52,
					height: 52,
					borderRadius: '50%',
					background: '#FFFFFF',
					boxShadow: `0 0 0 10px rgba(255,255,255,0.18), 0 0 ${placed ? 60 : 24}px rgba(255,255,255,${placed ? 0.9 : 0.4})`,
					transform: `scale(${dotIn * dotScale})`,
				}}
			/>
			<div
				style={{
					position: 'absolute',
					left: placed ? END.x - 125 : dot.x + 44,
					top: placed ? END.y + 50 : dot.y - 28,
					padding: '10px 22px',
					borderRadius: 28,
					background: placed ? '#F5F5F5' : 'rgba(255,255,255,0.1)',
					border: '1.5px solid rgba(255,255,255,0.2)',
					fontFamily: F.text,
					fontWeight: 650,
					fontSize: 28,
					color: placed ? '#0A0A0A' : C.white,
					whiteSpace: 'nowrap',
					opacity: clamp(dotIn * 2),
					transform: placed ? `scale(${0.85 + snap * 0.15})` : undefined,
				}}
			>
				{placed ? 'Global · Luxury' : 'Your brand'}
			</div>

			{/* strategy deliverables tick off once the brand is placed */}
			<div style={{position: 'absolute', left: 54, right: 54, top: 940, display: 'flex', gap: 16}}>
				{['Positioning', 'Audience', 'Story'].map((label, i) => {
					const on = range(t, STRAT.release + 0.12 + i * 0.1, STRAT.release + 0.3 + i * 0.1);
					return (
						<div
							key={label}
							style={{
								flex: 1,
								height: 76,
								borderRadius: 38,
								border: '1.5px solid rgba(255,255,255,0.16)',
								background: on > 0.5 ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.04)',
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								gap: 12,
								fontFamily: F.text,
								fontWeight: 600,
								fontSize: 28,
								color: on > 0.5 ? C.white : C.grey,
								opacity: labels,
							}}
						>
							{on > 0 && <Glyph name="check" size={30} stroke={3} draw={on} />}
							{label}
						</div>
					);
				})}
			</div>

			{cursor && <Cursor t={t} keys={KEYS} clicks={[STRAT.grab, STRAT.release]} show={[STRAT.cursorIn, 2.28]} />}
		</div>
	);
};
