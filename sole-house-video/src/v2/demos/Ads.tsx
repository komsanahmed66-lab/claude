import React from 'react';
import {AI_STOPS, C, E, F, clamp, lerp, rand, range, sp} from '../lib';
import {CARD} from '../services';
import {Cursor, Glyph, pressAt} from '../ui';

export const ADS_CLICK = 0.7;
const TOG = {x: CARD.w - 50 - 156, y: 54, w: 156, h: 92};
const CH = {x: 50, y: 450, w: CARD.w - 100, h: 560};

const N = 28;
const pts = Array.from({length: N}, (_, i) => {
	const p = i / (N - 1);
	const trend = Math.pow(p, 1.6);
	const noise = (rand(i + 5) - 0.5) * 0.12 * (1 - p * 0.5);
	return {x: p, y: clamp(0.06 + trend * 0.82 + noise, 0.02, 0.96)};
});

export const AdsDemo: React.FC<{t: number; cursor?: boolean}> = ({t, cursor = true}) => {
	const ui = E.outExpo(range(t, 0.05, 0.5));
	const on = sp(t, ADS_CLICK, {damping: 14, stiffness: 260});
	const press = pressAt(t, [ADS_CLICK]);
	const grow = E.inOutCubic(range(t, ADS_CLICK + 0.15, 2.15));
	const roas = lerp(0, 4.8, E.outExpo(range(t, ADS_CLICK + 0.15, 2.1)));
	const rev = lerp(0, 312, E.outExpo(range(t, ADS_CLICK + 0.15, 2.1)));

	const PW = CH.w - 60;
	const PH = CH.h - 120;
	const px = (x: number) => 30 + x * PW;
	const py = (y: number) => 60 + (1 - y) * PH;
	const shown = pts.filter((p) => p.x <= grow + 1e-6);
	const last = shown[shown.length - 1] ?? pts[0];
	const d = shown.map((p, i) => `${i === 0 ? 'M' : 'L'}${px(p.x).toFixed(1)} ${py(p.y).toFixed(1)}`).join(' ');
	const area = shown.length > 1 ? `${d} L${px(last.x)} ${py(0)} L${px(0)} ${py(0)} Z` : '';

	return (
		<div style={{position: 'absolute', inset: 0, opacity: ui}}>
			<div style={{position: 'absolute', left: 54, top: 52, fontFamily: F.display, fontWeight: 700, fontSize: 50, letterSpacing: '-0.02em', color: C.white}}>Summer Drop</div>
			<div style={{position: 'absolute', left: 54, top: 118, fontFamily: F.text, fontSize: 28, color: C.grey}}>Meta · TikTok · Google</div>

			{/* toggle */}
			<div
				style={{
					position: 'absolute',
					left: TOG.x,
					top: TOG.y,
					width: TOG.w,
					height: TOG.h,
					borderRadius: TOG.h / 2,
					background: on > 0.5 ? C.green : '#3A3A3C',
					boxShadow: on > 0.5 ? `0 0 ${50 * on}px rgba(255,255,255,0.45)` : 'none',
					transform: `scale(${1 - press * 0.06})`,
				}}
			>
				<div
					style={{
						position: 'absolute',
						top: 6,
						left: lerp(6, TOG.w - TOG.h + 6, on),
						width: TOG.h - 12 + press * 14,
						height: TOG.h - 12,
						borderRadius: (TOG.h - 12) / 2,
						background: on > 0.5 ? '#0A0A0A' : '#fff',
						boxShadow: '0 4px 12px rgba(0,0,0,0.35)',
					}}
				/>
			</div>
			<div
				style={{
					position: 'absolute',
					right: 50,
					top: 160,
					display: 'flex',
					alignItems: 'center',
					gap: 10,
					fontFamily: F.text,
					fontWeight: 600,
					fontSize: 26,
					color: on > 0.5 ? C.green : C.grey,
				}}
			>
				<div style={{width: 14, height: 14, borderRadius: '50%', background: on > 0.5 ? C.green : C.grey}} />
				{on > 0.5 ? 'Live' : 'Paused'}
			</div>

			{/* metrics */}
			{[
				{label: 'ROAS', value: `${roas.toFixed(1)}x`},
				{label: 'Revenue', value: `EGP ${Math.round(rev)}K`},
			].map((m, i) => (
				<div
					key={m.label}
					style={{
						position: 'absolute',
						left: 50 + i * ((CARD.w - 100) / 2 + 10),
						top: 222,
						width: (CARD.w - 100) / 2 - 10,
						height: 200,
						borderRadius: 32,
						background: 'rgba(255,255,255,0.05)',
						border: '1.5px solid rgba(255,255,255,0.08)',
						padding: '28px 32px',
						boxSizing: 'border-box',
					}}
				>
					<div style={{fontFamily: F.text, fontSize: 28, color: C.grey}}>{m.label}</div>
					<div style={{fontFamily: F.display, fontWeight: 750, fontSize: 76, letterSpacing: '-0.03em', color: C.white, marginTop: 4, whiteSpace: 'nowrap'}}>{m.value}</div>
					<div style={{position: 'absolute', right: 28, top: 30, fontFamily: F.text, fontWeight: 650, fontSize: 24, color: C.green, opacity: range(t, 1.4, 1.7)}}>
						▲ {i === 0 ? '212%' : '3.4x'}
					</div>
				</div>
			))}

			{/* chart */}
			<div style={{position: 'absolute', left: CH.x, top: CH.y, width: CH.w, height: CH.h, borderRadius: 32, background: 'rgba(255,255,255,0.04)', border: '1.5px solid rgba(255,255,255,0.08)'}}>
				{[0, 1, 2, 3].map((k) => (
					<div key={k} style={{position: 'absolute', left: 30, right: 30, top: 60 + (k * PH) / 3, height: 1, background: 'rgba(255,255,255,0.07)'}} />
				))}
				<svg width={CH.w} height={CH.h} style={{position: 'absolute', inset: 0}}>
					<defs>
						<linearGradient id="ads-line" x1="0" x2="1" y1="0" y2="0">
							{AI_STOPS.map((s, i) => (
								<stop key={s} offset={i / (AI_STOPS.length - 1)} stopColor={s} />
							))}
						</linearGradient>
						<linearGradient id="ads-area" x1="0" x2="0" y1="0" y2="1">
							<stop offset="0" stopColor="#FFFFFF" stopOpacity={0.22} />
							<stop offset="1" stopColor="#FFFFFF" stopOpacity={0} />
						</linearGradient>
					</defs>
					{area && <path d={area} fill="url(#ads-area)" />}
					{shown.length > 1 && <path d={d} fill="none" stroke="url(#ads-line)" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />}
				</svg>
				{grow > 0.02 && (
					<>
						<div
							style={{
								position: 'absolute',
								left: px(last.x) - 14,
								top: py(last.y) - 14,
								width: 28,
								height: 28,
								borderRadius: '50%',
								background: '#fff',
								boxShadow: '0 0 0 8px rgba(255,255,255,0.2), 0 0 30px rgba(255,255,255,0.8)',
							}}
						/>
						<div
							style={{
								position: 'absolute',
								left: Math.min(px(last.x) - 120, CH.w - 270),
								top: py(last.y) - 96,
								padding: '10px 20px',
								borderRadius: 20,
								background: '#F5F5F7',
								fontFamily: F.text,
								fontWeight: 700,
								fontSize: 28,
								color: '#0A0A0A',
								whiteSpace: 'nowrap',
								opacity: range(t, 1.2, 1.4),
							}}
						>
							EGP {Math.round(rev)}K
						</div>
					</>
				)}
			</div>

			{cursor && (
				<Cursor
					t={t}
					keys={[
						{t: 0.2, x: 860, y: 1150},
						{t: ADS_CLICK - 0.07, x: TOG.x + TOG.w * 0.5, y: TOG.y + TOG.h * 0.6},
						{t: 1.6, x: CARD.w - 120, y: 1000},
						{t: 2.4, x: CARD.w - 100, y: 1040},
					]}
					clicks={[ADS_CLICK]}
					show={[0.2, 1.7]}
				/>
			)}
		</div>
	);
};
