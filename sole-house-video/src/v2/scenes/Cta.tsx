import React from 'react';
import {AbsoluteFill} from 'remotion';
import {AI_CONIC, AI_GRADIENT, C, E, F, clamp, range, sp, useTime} from '../lib';
import {CTA} from '../timeline';
import {LOGO_ASPECT, Logo} from '../Logo';
import {Backdrop, Cursor, Grain, Glyph, pressAt} from '../ui';

const BTN = {w: 720, h: 156, y: 1150};
const BX = 540 - BTN.w / 2;
const LOGO_W = 620;
const LOGO_TOP = 520;

export const Cta: React.FC = () => {
	const t = useTime();
	const ring = sp(t, 0, {damping: 13, stiffness: 80});
	const url = E.outExpo(range(t, CTA.url, CTA.url + 0.55));
	const btn = sp(t, CTA.button, {damping: 12, stiffness: 180});
	const hover = E.outCubic(range(t, CTA.hover, CTA.hover + 0.3));
	const press = pressAt(t, [CTA.click]);
	const done = E.outCubic(range(t, CTA.click + 0.12, CTA.click + 0.4));
	const burst = range(t, CTA.click, CTA.click + 0.7);
	const contact = E.outExpo(range(t, CTA.click + 0.35, CTA.click + 0.9));
	const fade = range(t, CTA.end - 0.35, CTA.end);

	return (
		<AbsoluteFill>
			<Backdrop intensity={1} />
			<div style={{position: 'absolute', left: 540 - 560, top: LOGO_TOP + (LOGO_W * LOGO_ASPECT) / 2 - 560, width: 1120, height: 1120, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.11), rgba(255,255,255,0.03) 45%, transparent 68%)', opacity: ring, transform: `scale(${0.85 + ring * 0.15})`}} />
			<div style={{position: 'absolute', left: 540 - LOGO_W / 2, top: LOGO_TOP}}>
				<Logo width={LOGO_W} t={t} start={CTA.logo} stagger={0.06} dotAt={CTA.dot} sweepAt={CTA.sweep} />
			</div>
			<div
				style={{
					position: 'absolute',
					left: 0,
					right: 0,
					top: 930,
					textAlign: 'center',
					fontFamily: F.display,
					fontWeight: 600,
					fontSize: 66,
					letterSpacing: '-0.01em',
					color: C.white,
					opacity: url,
					transform: `translateY(${(1 - url) * 30}px)`,
					filter: `blur(${(1 - url) * 12}px)`,
				}}
			>
				solehouse.co
			</div>

			{/* button with animated silver border */}
			<div
				style={{
					position: 'absolute',
					left: BX,
					top: BTN.y,
					width: BTN.w,
					height: BTN.h,
					transform: `scale(${btn * (1 + hover * 0.04) * (1 - press * 0.06)})`,
					opacity: clamp(btn * 2),
				}}
			>
				<div
					style={{
						position: 'absolute',
						inset: -30,
						borderRadius: BTN.h,
						backgroundImage: AI_GRADIENT,
						backgroundSize: '200% 100%',
						backgroundPosition: `${(t * 60) % 200}% 0`,
						filter: 'blur(40px)',
						opacity: 0.22 + hover * 0.4 + burst * (1 - burst) * 1.5,
					}}
				/>
				<div style={{position: 'absolute', inset: 0, borderRadius: BTN.h / 2, overflow: 'hidden'}}>
					<div
						style={{
							position: 'absolute',
							left: '50%',
							top: '50%',
							width: 900,
							height: 900,
							marginLeft: -450,
							marginTop: -450,
							background: AI_CONIC,
							transform: `rotate(${t * 120}deg)`,
						}}
					/>
					<div
						style={{
							position: 'absolute',
							inset: 4,
							borderRadius: BTN.h / 2 - 4,
							background: done > 0 ? `rgba(245,245,245,${done})` : 'linear-gradient(180deg, #1B1B1B, #0D0D0D)',
						}}
					/>
				</div>
				<div
					style={{
						position: 'absolute',
						inset: 0,
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						gap: 20,
						fontFamily: F.text,
						fontWeight: 650,
						fontSize: 52,
						color: done > 0.5 ? '#0A0A0A' : C.white,
					}}
				>
					{done > 0.5 ? (
						<>
							<Glyph name="check" size={56} stroke={3} color="#0A0A0A" draw={range(t, CTA.click + 0.25, CTA.click + 0.5)} />
							Let's talk
						</>
					) : (
						<>
							Start your project
							<div style={{transform: `translateX(${hover * 10}px)`}}>
								<Glyph name="arrow" size={50} stroke={2.6} />
							</div>
						</>
					)}
				</div>
			</div>

			{/* click shockwave */}
			{burst > 0 && burst < 1 && (
				<div
					style={{
						position: 'absolute',
						left: 540 - 400,
						top: BTN.y + BTN.h / 2 - 400,
						width: 800,
						height: 800,
						borderRadius: '50%',
						border: '4px solid rgba(255,255,255,0.8)',
						transform: `scale(${0.2 + E.outCubic(burst) * 1.2})`,
						opacity: 1 - burst,
					}}
				/>
			)}

			<div
				style={{
					position: 'absolute',
					left: 0,
					right: 0,
					top: 1390,
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					gap: 16,
					opacity: contact,
					transform: `translateY(${(1 - contact) * 40}px)`,
				}}
			>
				<div style={{fontFamily: F.text, fontWeight: 600, fontSize: 26, letterSpacing: '0.36em', color: C.grey}}>GET IN TOUCH</div>
				<div style={{fontFamily: F.display, fontWeight: 700, fontSize: 64, letterSpacing: '-0.02em', color: C.white}}>info@solehouse.co</div>
			</div>

			<Cursor
				t={t}
				keys={[
					{t: CTA.cursorIn, x: 1000, y: 1960},
					{t: CTA.hover + 0.05, x: 640, y: BTN.y + 100},
					{t: CTA.click - 0.08, x: 610, y: BTN.y + 92},
					{t: CTA.click + 0.9, x: 960, y: BTN.y + 640},
				]}
				clicks={[CTA.click]}
				show={[CTA.cursorIn, CTA.click + 0.8]}
			/>
			<Grain />
			<AbsoluteFill style={{background: '#000', opacity: fade}} />
		</AbsoluteFill>
	);
};
