import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, E, F, clamp, range, sp, useTime} from '../lib';
import {CARD, SERVICES} from '../services';
import {BENTO} from '../timeline';
import {Backdrop, GradientText, Grain, Glyph} from '../ui';
import {DEMOS, cardStyle} from './Services';

const TILES = [
	{x: 50, y: 660, w: 480, h: 540, focus: 0.45},
	{x: 550, y: 660, w: 480, h: 260, focus: 0.42},
	{x: 550, y: 940, w: 480, h: 260, focus: 0.33},
	{x: 50, y: 1220, w: 980, h: 270, focus: 0.86},
	{x: 50, y: 1510, w: 480, h: 290, focus: 0.3},
	{x: 550, y: 1510, w: 480, h: 290, focus: 0.78},
];

const PHRASES: {a: string; b?: string; accentB?: boolean}[] = [
	{a: 'One team.'},
	{a: 'One point', b: 'of contact.'},
	{a: 'Everything', b: 'covered.', accentB: true},
];

export const Bento: React.FC = () => {
	const t = useTime();
	const col = E.inExpo(range(t, BENTO.collapse, BENTO.collapse + 0.4));
	const tilt = 1 - E.outCubic(range(t, 0, 1.0));

	return (
		<AbsoluteFill>
			<Backdrop intensity={0.8} />
			{/* headline */}
			<div style={{position: 'absolute', left: 0, right: 0, top: 170, height: 440, opacity: 1 - col}}>
				{PHRASES.map((p, i) => {
					const st = BENTO.phrases[i] - 0.05;
					const en = BENTO.phrases[i + 1] !== undefined ? BENTO.phrases[i + 1] - 0.05 : 99;
					const pin = E.outExpo(range(t, st, st + 0.45));
					const pout = E.inExpo(range(t, en - 0.14, en + 0.06));
					if (pin <= 0 || pout >= 1) return null;
					const single = !p.b;
					return (
						<div
							key={i}
							style={{
								position: 'absolute',
								inset: 0,
								display: 'flex',
								flexDirection: 'column',
								alignItems: 'center',
								justifyContent: 'center',
								opacity: clamp(pin * 1.6) * (1 - pout),
								transform: `translateY(${(1 - pin) * 80 - pout * 80}px) scale(${1 + (1 - pin) * 0.22})`,
								filter: `blur(${(1 - pin) * 20 + pout * 20}px)`,
							}}
						>
							<div style={{fontFamily: F.display, fontWeight: 800, fontSize: single ? 190 : 150, letterSpacing: '-0.05em', lineHeight: 1.02, color: C.white}}>
								{p.a}
							</div>
							{p.b && (
								<div
									style={{
										fontFamily: p.accentB ? F.serif : F.display,
										fontStyle: p.accentB ? 'italic' : 'normal',
										fontWeight: p.accentB ? 400 : 800,
										fontSize: p.accentB ? 176 : 150,
										letterSpacing: p.accentB ? '-0.01em' : '-0.05em',
										lineHeight: 1.02,
										color: C.white,
									}}
								>
									{p.accentB ? <GradientText shift={t * 40}>{p.b}</GradientText> : p.b}
								</div>
							)}
						</div>
					);
				})}
			</div>

			{/* bento grid */}
			<div style={{position: 'absolute', inset: 0, perspective: 2400}}>
				<div
					style={{
						position: 'absolute',
						inset: 0,
						transform: `rotateX(${tilt * 22}deg) translateY(${tilt * 60}px) scale(${1 - col})`,
						transformOrigin: '540px 1230px',
						opacity: 1 - col,
						filter: col > 0.01 ? `blur(${col * 16}px)` : undefined,
					}}
				>
					{TILES.map((tile, i) => {
						const s = SERVICES[i];
						const Demo = DEMOS[i];
						const p = sp(t, i * 0.06, {damping: 15, stiffness: 140});
						const scale = Math.max(tile.w / CARD.w, tile.h / CARD.h);
						const dh = CARD.h * scale;
						const dw = CARD.w * scale;
						const oy = Math.min(0, Math.max(tile.h - dh, -(dh * tile.focus - tile.h / 2)));
						const ox = (tile.w - dw) / 2;
						const float = Math.sin(t * 1.6 + i) * 4;
						return (
							<div
								key={s.app}
								style={{
									position: 'absolute',
									left: tile.x,
									top: tile.y + float,
									width: tile.w,
									height: tile.h,
									...cardStyle(s.colors[0]),
									borderRadius: 44,
									transform: `translateY(${(1 - p) * (700 + i * 90)}px) rotateX(${(1 - p) * 40}deg)`,
									opacity: clamp(p * 2),
								}}
							>
								<div
									style={{
										position: 'absolute',
										left: ox,
										top: oy,
										width: CARD.w,
										height: CARD.h,
										transform: `scale(${scale})`,
										transformOrigin: '0 0',
									}}
								>
									<Demo t={2.4} cursor={false} />
								</div>
								<div
									style={{
										position: 'absolute',
										left: 0,
										right: 0,
										bottom: 0,
										height: 110,
										background: 'linear-gradient(180deg, transparent, rgba(0,0,0,0.85))',
									}}
								/>
								<div
									style={{
										position: 'absolute',
										left: 24,
										bottom: 22,
										display: 'flex',
										alignItems: 'center',
										gap: 12,
										padding: '10px 20px 10px 12px',
										borderRadius: 30,
										background: 'rgba(20,20,22,0.8)',
										border: '1.5px solid rgba(255,255,255,0.14)',
										fontFamily: F.text,
										fontWeight: 600,
										fontSize: 28,
										color: C.white,
									}}
								>
									<div
										style={{
											width: 40,
											height: 40,
											borderRadius: 12,
											background: `linear-gradient(145deg, ${s.colors[0]}, ${s.colors[1]})`,
											display: 'flex',
											alignItems: 'center',
											justifyContent: 'center',
										}}
									>
										<Glyph name={s.glyph} size={24} stroke={2.2} />
									</div>
									{s.app}
								</div>
							</div>
						);
					})}
				</div>
			</div>
			<Grain />
		</AbsoluteFill>
	);
};
