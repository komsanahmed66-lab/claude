import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, E, F, clamp, rand, range, sp, useTime} from '../lib';
import {REVEAL} from '../timeline';
import {Logo} from '../Logo';
import {Backdrop, GlowRing, Grain} from '../ui';

const LOGO_W = 700;

const Particles: React.FC<{t: number}> = ({t}) => (
	<>
		{Array.from({length: 46}).map((_, i) => {
			const a = rand(i) * Math.PI * 2;
			const speed = 260 + rand(i + 99) * 620;
			const p = E.outCubic(range(t, 0.02, 2.2));
			const r = p * speed;
			const life = 1 - range(t, 0.4 + rand(i + 7) * 1.2, 2.3);
			const s = 3 + rand(i + 3) * 6;
			return (
				<div
					key={i}
					style={{
						position: 'absolute',
						left: 540 + Math.cos(a) * r - s / 2,
						top: 960 + Math.sin(a) * r * 0.8 - s / 2,
						width: s,
						height: s,
						borderRadius: '50%',
						background: i % 3 === 0 ? '#fff' : '#BDBDBD',
						opacity: clamp(life) * 0.85,
						boxShadow: '0 0 12px rgba(255,255,255,0.6)',
					}}
				/>
			);
		})}
	</>
);

export const Reveal: React.FC = () => {
	const t = useTime();
	const flash = 1 - E.outCubic(range(t, 0, 0.4));
	const ring = sp(t, 0, {damping: 11, stiffness: 90});
	const pulse = 1 + Math.sin(t * 3.2) * 0.03;
	const sub = E.outExpo(range(t, REVEAL.sub, REVEAL.sub + 0.6));
	const camera = 1.1 - E.outCubic(range(t, 0, 2.4)) * 0.1;
	const exit = E.inExpo(range(t, 2.12, 2.4));

	return (
		<AbsoluteFill>
			<Backdrop intensity={0.9} />
			<GlowRing x={540} y={960} size={1290 * ring * pulse} opacity={0.9 * (1 - exit)} rotate={t * 60} blur={1.5} thickness={0.008} falloff={0.8} />
			<GlowRing x={540} y={960} size={1290 * ring * pulse} opacity={0.9 * (1 - exit) * 0.45} rotate={t * 60} blur={26} thickness={0.03} falloff={5} />
			<div style={{position: 'absolute', left: 540 - 520, top: 960 - 520, width: 1040, height: 1040, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.07), transparent 65%)', opacity: ring}} />
			<Particles t={t} />
			<AbsoluteFill
				style={{
					transform: `scale(${camera * (1 + exit * 0.5)})`,
					transformOrigin: '540px 960px',
					opacity: 1 - exit,
					filter: exit > 0 ? `blur(${exit * 20}px)` : undefined,
				}}
			>
				<div style={{position: 'absolute', left: 540 - LOGO_W / 2, top: 960 - (LOGO_W * 0.4686) / 2}}>
					<Logo width={LOGO_W} t={t} start={REVEAL.logo} stagger={0.07} dotAt={REVEAL.dot} sweepAt={REVEAL.sweep} />
				</div>
				<div
					style={{
						position: 'absolute',
						left: 0,
						right: 0,
						top: 1180,
						textAlign: 'center',
						fontFamily: F.text,
						fontWeight: 500,
						fontSize: 30,
						letterSpacing: '0.42em',
						color: C.grey,
						opacity: sub,
						transform: `translateY(${(1 - sub) * 20}px)`,
					}}
				>
					SOLEHOUSE.CO
				</div>
				<div style={{position: 'absolute', left: 540 - 70 * sub, top: 1236, height: 2, width: 140 * sub, background: 'rgba(255,255,255,0.6)', opacity: sub}} />
			</AbsoluteFill>
			<AbsoluteFill style={{background: '#fff', opacity: flash}} />
			<Grain />
		</AbsoluteFill>
	);
};
