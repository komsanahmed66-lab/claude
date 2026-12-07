import React from 'react';
import {C, E, F, clamp, lerp, rand, range, sp} from '../lib';
import {CARD} from '../services';
import {Cursor, Glyph, pressAt} from '../ui';

export const CONTENT_CLICKS = [0.75, 1.15, 1.55];
const [GRAB, DROP, EXPORT] = CONTENT_CLICKS;
const TL_X = 130;
const TL_W = CARD.w - TL_X - 50;
const TRACK_Y = [610, 704, 798];
const TRACK_H = [80, 80, 70];
const DRAG = {from: 560, to: 392, w: 170};
const BTN = {x: CARD.w - 50 - 320, y: 940, w: 320, h: 92};

export const ContentDemo: React.FC<{t: number; cursor?: boolean}> = ({t, cursor = true}) => {
	const ui = E.outExpo(range(t, 0.05, 0.5));
	const play = range(t, 0, 2.4);
	const playX = TL_X + 10 + play * (TL_W - 20);
	const dragP = E.inOutCubic(range(t, GRAB + 0.05, DROP - 0.03));
	const clipX = lerp(DRAG.from, DRAG.to, dragP);
	const lifted = t > GRAB && t < DROP ? 1 : 0;
	const snap = range(t, DROP - 0.04, DROP + 0.3);
	const press = pressAt(t, [EXPORT]);
	const exp = E.inOutCubic(range(t, EXPORT + 0.05, EXPORT + 0.5));
	const exported = sp(t, EXPORT + 0.52, {damping: 12, stiffness: 220});
	const secs = Math.floor(12 + t);
	const frames = Math.floor((t * 60) % 60);
	const rec = Math.floor(t * 2.5) % 2 === 0;

	return (
		<div style={{position: 'absolute', inset: 0, opacity: ui}}>
			{/* monitor */}
			<div
				style={{
					position: 'absolute',
					left: 50,
					top: 50,
					width: CARD.w - 100,
					height: 500,
					borderRadius: 30,
					overflow: 'hidden',
					background: 'linear-gradient(180deg, #1B2A4A 0%, #6B3F5E 45%, #E0814A 75%, #F4B860 100%)',
				}}
			>
				<div
					style={{
						position: 'absolute',
						left: 470 - 90 + Math.sin(t) * 10,
						top: 250 - t * 10,
						width: 180,
						height: 180,
						borderRadius: '50%',
						background: 'radial-gradient(circle, #FFE7B0 0%, #FFB45E 60%, transparent 72%)',
					}}
				/>
				<svg width={CARD.w - 100} height={500} style={{position: 'absolute', inset: 0}}>
					<path d="M0 380 L120 300 L230 350 L360 270 L480 340 L600 290 L720 350 L840 310 L840 500 L0 500 Z" fill="#160F1C" />
					<path d="M0 430 L160 380 L320 420 L470 370 L640 430 L840 390 L840 500 L0 500 Z" fill="#0B080E" />
				</svg>
				{[1, 2].map((k) => (
					<React.Fragment key={k}>
						<div style={{position: 'absolute', left: ((CARD.w - 100) * k) / 3, top: 0, bottom: 0, width: 1, background: 'rgba(255,255,255,0.18)'}} />
						<div style={{position: 'absolute', top: (500 * k) / 3, left: 0, right: 0, height: 1, background: 'rgba(255,255,255,0.18)'}} />
					</React.Fragment>
				))}
				<div style={{position: 'absolute', left: 30, top: 26, display: 'flex', alignItems: 'center', gap: 12, fontFamily: F.text, fontWeight: 700, fontSize: 28, color: '#fff'}}>
					<div style={{width: 22, height: 22, borderRadius: '50%', background: '#FF3B30', opacity: rec ? 1 : 0.25}} />
					REC
				</div>
				<div style={{position: 'absolute', right: 30, top: 26, fontFamily: 'monospace', fontSize: 28, color: '#fff'}}>
					00:00:{String(secs).padStart(2, '0')}:{String(frames).padStart(2, '0')}
				</div>
				<div style={{position: 'absolute', left: 30, bottom: 24, fontFamily: F.text, fontWeight: 600, fontSize: 24, letterSpacing: '0.16em', color: 'rgba(255,255,255,0.85)'}}>
					4K · 60 FPS · 9:16
				</div>
			</div>

			{/* ruler */}
			{Array.from({length: 20}).map((_, i) => (
				<div
					key={i}
					style={{position: 'absolute', left: TL_X + (i * TL_W) / 19, top: 572, width: 2, height: i % 4 === 0 ? 22 : 12, background: 'rgba(255,255,255,0.25)'}}
				/>
			))}

			{/* tracks */}
			{['V2', 'V1', 'A1'].map((l, i) => (
				<React.Fragment key={l}>
					<div style={{position: 'absolute', left: 50, top: TRACK_Y[i], width: 64, height: TRACK_H[i], display: 'flex', alignItems: 'center', fontFamily: F.text, fontWeight: 600, fontSize: 26, color: C.grey}}>
						{l}
					</div>
					<div style={{position: 'absolute', left: TL_X, top: TRACK_Y[i], width: TL_W, height: TRACK_H[i], borderRadius: 14, background: 'rgba(255,255,255,0.04)'}} />
				</React.Fragment>
			))}
			{[
				{x: TL_X, w: 230, c: ['#5E5CE6', '#BF5AF2']},
				{x: TL_X + 236, w: 220, c: ['#FF9F0A', '#FF375F']},
				{x: TL_X + 462, w: TL_W - 462, c: ['#30D158', '#0A84FF']},
			].map((clip, i) => (
				<div
					key={i}
					style={{
						position: 'absolute',
						left: clip.x,
						top: TRACK_Y[1],
						width: clip.w,
						height: TRACK_H[1],
						borderRadius: 14,
						background: `linear-gradient(90deg, ${clip.c[0]}, ${clip.c[1]})`,
						backgroundImage: `repeating-linear-gradient(90deg, rgba(0,0,0,0.18) 0 2px, transparent 2px 46px), linear-gradient(90deg, ${clip.c[0]}, ${clip.c[1]})`,
					}}
				/>
			))}
			{/* waveform */}
			{Array.from({length: 64}).map((_, i) => {
				const h = 10 + Math.abs(Math.sin(i * 0.7) * 0.6 + rand(i) * 0.4) * 46;
				return (
					<div
						key={i}
						style={{position: 'absolute', left: TL_X + 8 + i * ((TL_W - 16) / 64), top: TRACK_Y[2] + TRACK_H[2] / 2 - h / 2, width: 5, height: h, borderRadius: 3, background: 'rgba(100,210,255,0.75)'}}
					/>
				);
			})}

			{/* snap guide */}
			{snap > 0 && snap < 1 && (
				<div style={{position: 'absolute', left: DRAG.to - 2, top: 590, width: 4, height: 300, background: '#FFD60A', opacity: 1 - snap, boxShadow: '0 0 20px #FFD60A'}} />
			)}

			{/* draggable title clip */}
			<div
				style={{
					position: 'absolute',
					left: clipX,
					top: TRACK_Y[0] - lifted * 10,
					width: DRAG.w,
					height: TRACK_H[0],
					borderRadius: 14,
					background: 'linear-gradient(90deg, #F5F5F7, #D8C3A5)',
					display: 'flex',
					alignItems: 'center',
					paddingLeft: 18,
					fontFamily: F.text,
					fontWeight: 700,
					fontSize: 24,
					color: '#111',
					boxShadow: lifted ? '0 18px 40px rgba(0,0,0,0.6)' : 'none',
					transform: `scale(${1 + lifted * 0.04})`,
				}}
			>
				TITLE
			</div>

			{/* playhead */}
			<div style={{position: 'absolute', left: playX - 1.5, top: 566, width: 3, height: 312, background: '#fff', boxShadow: '0 0 12px rgba(255,255,255,0.8)'}} />
			<div style={{position: 'absolute', left: playX - 12, top: 556, width: 24, height: 20, background: '#fff', clipPath: 'polygon(0 0, 100% 0, 50% 100%)'}} />

			{/* export */}
			<div style={{position: 'absolute', left: 54, top: BTN.y + 26, fontFamily: F.text, fontSize: 28, color: C.grey}}>Reels · TikTok · YouTube</div>
			<div
				style={{
					position: 'absolute',
					left: BTN.x,
					top: BTN.y,
					width: BTN.w,
					height: BTN.h,
					borderRadius: BTN.h / 2,
					overflow: 'hidden',
					background: exp > 0 ? 'rgba(255,255,255,0.12)' : '#F5F5F7',
					transform: `scale(${(1 - press * 0.06) * (1 + exported * 0.0)})`,
				}}
			>
				<div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${exp * 100}%`, background: 'linear-gradient(90deg, #5E5CE6, #BF5AF2, #FF375F)'}} />
				<div
					style={{
						position: 'absolute',
						inset: 0,
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						gap: 12,
						fontFamily: F.text,
						fontWeight: 650,
						fontSize: 36,
						color: exp > 0 ? '#fff' : '#0A0A0A',
					}}
				>
					{exported > 0.05 ? (
						<>
							<Glyph name="check" size={36} stroke={3} draw={clamp(exported)} /> Exported
						</>
					) : exp > 0 ? (
						`${Math.round(exp * 100)}%`
					) : (
						'Export'
					)}
				</div>
			</div>

			{cursor && (
				<Cursor
					t={t}
					keys={[
						{t: 0.3, x: 880, y: 1150},
						{t: GRAB - 0.05, x: DRAG.from + 80, y: TRACK_Y[0] + 46},
						{t: GRAB + 0.05, x: DRAG.from + 80, y: TRACK_Y[0] + 40},
						{t: DROP - 0.03, x: DRAG.to + 80, y: TRACK_Y[0] + 40},
						{t: EXPORT - 0.07, x: BTN.x + BTN.w * 0.55, y: BTN.y + BTN.h * 0.55},
						{t: 2.4, x: BTN.x + BTN.w * 0.62, y: BTN.y + 160},
					]}
					clicks={CONTENT_CLICKS}
					show={[0.3, 2.25]}
				/>
			)}
		</div>
	);
};
