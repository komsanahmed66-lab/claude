import React from 'react';
import {C, E, F, range} from '../lib';
import {DESIGN} from '../timeline';
import {LOGO_ASPECT, Logo, logoDotPos} from '../Logo';
import {Cursor, CursorKey, Glyph, pointAt} from '../ui';

// design-tool artboard inside the 940x1060 card
const AB = {x: 60, y: 120, w: 820, h: 760};
const LW = 620;
const LH = LW * LOGO_ASPECT;
const LX = AB.x + (AB.w - LW) / 2;
const LY = AB.y + (AB.h - LH) / 2 - 10;
const dp = logoDotPos(LW);
const DOT = {x: LX + dp.x, y: LY + dp.y, r: dp.r};
const TIP = {x: 6, y: 8};

const KEYS: CursorKey[] = [
	{t: DESIGN.cursorIn, x: 860, y: 1120},
	{t: DESIGN.drop - 0.06, x: DOT.x + TIP.x, y: DOT.y + TIP.y},
	{t: DESIGN.drop + 0.1, x: DOT.x + TIP.x, y: DOT.y + TIP.y},
	{t: 2.4, x: DOT.x + 40, y: DOT.y + 330},
];

const Handle: React.FC<{x: number; y: number}> = ({x, y}) => (
	<div style={{position: 'absolute', left: x - 8, top: y - 8, width: 16, height: 16, background: '#fff', border: '2px solid #0A0A0A'}} />
);

export const DesignDemo: React.FC<{t: number; cursor?: boolean}> = ({t, cursor = true}) => {
	const ui = E.outExpo(range(t, 0.02, 0.35));
	const guides = E.inOutCubic(range(t, 0.15, 0.6));
	const sel = range(t, 0.55, 0.7) * (1 - range(t, DESIGN.invert - 0.1, DESIGN.invert));
	const carrying = t < DESIGN.drop;
	const cur = pointAt(KEYS, t);
	const smart = range(t, DESIGN.drop, DESIGN.drop + 0.06) * (1 - range(t, DESIGN.drop + 0.25, DESIGN.drop + 0.45));
	const inv = E.inOutCubic(range(t, DESIGN.invert, DESIGN.invert + 0.55));
	const spec = range(t, 0.5, 0.8);
	const pad = 22;

	const guideLines = [LY + LH * 0.075, LY + LH * 0.46, LY + LH * 0.54, LY + LH * 0.93];

	return (
		<div style={{position: 'absolute', inset: 0, opacity: ui}}>
			{/* tool bar */}
			<div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 92, borderBottom: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.03)'}}>
				<div style={{position: 'absolute', left: 40, top: 22, display: 'flex', gap: 26}}>
					{(['pen', 'text', 'layers', 'target'] as const).map((g, i) => (
						<div key={g} style={{width: 48, height: 48, borderRadius: 12, background: i === 0 ? 'rgba(255,255,255,0.14)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
							<Glyph name={g} size={30} color={i === 0 ? C.white : C.grey} stroke={2} />
						</div>
					))}
				</div>
				<div style={{position: 'absolute', left: 0, right: 0, top: 30, textAlign: 'center', fontFamily: F.text, fontWeight: 600, fontSize: 26, color: C.dim}}>logo-final</div>
				<div style={{position: 'absolute', right: 44, top: 30, fontFamily: F.text, fontSize: 26, color: C.grey}}>100%</div>
			</div>

			{/* artboard */}
			<div
				style={{
					position: 'absolute',
					left: AB.x,
					top: AB.y,
					width: AB.w,
					height: AB.h,
					borderRadius: 20,
					background: '#0B0B0B',
					backgroundImage: 'radial-gradient(rgba(255,255,255,0.12) 1.5px, transparent 1.5px)',
					backgroundSize: '28px 28px',
					border: '1.5px solid rgba(255,255,255,0.1)',
					overflow: 'hidden',
				}}
			/>
			<svg width={940} height={1060} style={{position: 'absolute', inset: 0, opacity: 1 - inv}}>
				<g stroke="rgba(255,255,255,0.4)" strokeWidth={1.5} strokeDasharray="6 8">
					{guideLines.map((y, i) => (
						<path key={i} d={`M${AB.x + 10} ${y} H${AB.x + 10 + (AB.w - 20) * guides}`} />
					))}
					<path d={`M${LX} ${AB.y + 10} V${AB.y + 10 + (AB.h - 20) * guides}`} />
				</g>
			</svg>
			<div style={{position: 'absolute', left: AB.x + 18, top: guideLines[0] - 34, fontFamily: F.text, fontSize: 20, letterSpacing: '0.12em', color: C.grey, opacity: guides * (1 - inv)}}>CAP</div>
			<div style={{position: 'absolute', left: AB.x + 18, top: guideLines[3] + 10, fontFamily: F.text, fontSize: 20, letterSpacing: '0.12em', color: C.grey, opacity: guides * (1 - inv)}}>BASELINE</div>

			<div style={{position: 'absolute', left: LX, top: LY}}>
				<Logo width={LW} t={t} start={0.08} stagger={0.035} dotAt={DESIGN.drop - 0.02} dotDrop={0} />
			</div>

			{/* selection box */}
			{sel > 0 && (
				<div style={{position: 'absolute', inset: 0, opacity: sel}}>
					<div style={{position: 'absolute', left: LX - pad, top: LY - pad, width: LW + pad * 2, height: LH + pad * 2, border: '2px solid rgba(255,255,255,0.85)'}} />
					{[0, 0.5, 1].flatMap((fx) =>
						[0, 0.5, 1]
							.filter((fy) => !(fx === 0.5 && fy === 0.5))
							.map((fy) => <Handle key={`${fx}-${fy}`} x={LX - pad + (LW + pad * 2) * fx} y={LY - pad + (LH + pad * 2) * fy} />),
					)}
					<div
						style={{
							position: 'absolute',
							left: LX + LW / 2 - 90,
							top: LY + LH + pad + 14,
							width: 180,
							padding: '6px 0',
							borderRadius: 8,
							background: '#F5F5F5',
							textAlign: 'center',
							fontFamily: F.text,
							fontWeight: 600,
							fontSize: 22,
							color: '#0A0A0A',
						}}
					>
						{Math.round(LW)} × {Math.round(LH)}
					</div>
				</div>
			)}

			{/* smart guide + spacing tag when the full stop snaps in */}
			{smart > 0 && (
				<div style={{position: 'absolute', inset: 0, opacity: smart}}>
					<div style={{position: 'absolute', left: AB.x + 10, top: DOT.y + DOT.r - 1, width: AB.w - 20, height: 2, background: 'rgba(255,255,255,0.9)'}} />
					<div style={{position: 'absolute', left: DOT.x - 70, top: DOT.y - 64, padding: '4px 12px', borderRadius: 8, background: '#F5F5F5', fontFamily: F.text, fontWeight: 700, fontSize: 20, color: '#0A0A0A'}}>
						snap
					</div>
				</div>
			)}

			{/* the full stop, carried by the cursor */}
			{carrying && t > DESIGN.cursorIn && (
				<div
					style={{
						position: 'absolute',
						left: cur.x - TIP.x - DOT.r,
						top: cur.y - TIP.y - DOT.r,
						width: DOT.r * 2,
						height: DOT.r * 2,
						borderRadius: '50%',
						background: C.logoDot,
						boxShadow: '0 10px 24px rgba(0,0,0,0.6)',
						opacity: range(t, DESIGN.cursorIn, DESIGN.cursorIn + 0.15),
						transform: 'scale(1.25)',
					}}
				/>
			)}

			{/* inverted artboard, wiped open from the full stop */}
			{inv > 0 && (
				<div style={{position: 'absolute', inset: 0, clipPath: `circle(${inv * 1300}px at ${DOT.x}px ${DOT.y}px)`}}>
					<div style={{position: 'absolute', left: AB.x, top: AB.y, width: AB.w, height: AB.h, borderRadius: 20, background: '#F4F4F2'}} />
					<div style={{position: 'absolute', left: LX, top: LY}}>
						<Logo width={LW} color="#0A0A0A" />
					</div>
				</div>
			)}

			{/* brand spec strip */}
			<div style={{position: 'absolute', left: 60, right: 60, top: 918, display: 'flex', alignItems: 'center', gap: 22, opacity: spec}}>
				{[
					{c: '#0A0A0A', n: 'Onyx'},
					{c: '#F4F4F2', n: 'Ivory'},
					{c: C.logoDot, n: 'Stone'},
				].map((s) => (
					<div key={s.n} style={{display: 'flex', alignItems: 'center', gap: 12, fontFamily: F.text, fontSize: 26, color: C.grey}}>
						<div style={{width: 40, height: 40, borderRadius: '50%', background: s.c, border: '2px solid rgba(255,255,255,0.25)'}} />
						{s.n}
					</div>
				))}
				<div style={{marginLeft: 'auto', fontFamily: F.brand, fontSize: 52, color: C.white, lineHeight: 1}}>Aa</div>
			</div>

			{cursor && <Cursor t={t} keys={KEYS} clicks={[DESIGN.drop]} show={[DESIGN.cursorIn, 2.28]} />}
		</div>
	);
};
