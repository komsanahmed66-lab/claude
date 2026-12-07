import React from 'react';
import {AbsoluteFill} from 'remotion';
import {AI_GRADIENT, C, E, F, clamp, lerp, rand, range, sp, useTime} from '../lib';
import {REVEAL} from '../timeline';
import {Backdrop, GlowRing, Grain} from '../ui';

const MARK = 'SOLE HOUSE';

/** Wordmark with per-letter blur assembly and a light sweep. p: assemble progress driver (seconds since start) */
export const Wordmark: React.FC<{t: number; start: number; size?: number; sweepAt?: number}> = ({
	t,
	start,
	size = 116,
	sweepAt,
}) => {
	const track = E.outExpo(range(t, start, start + 1.3));
	const letters = MARK.split('');
	const mid = (letters.length - 1) / 2;
	const sweep = sweepAt === undefined ? -1 : range(t, sweepAt, sweepAt + 0.7);
	return (
		<div style={{position: 'relative', display: 'inline-block'}}>
			<div
				style={{
					display: 'flex',
					fontFamily: F.brand,
					fontWeight: 500,
					fontSize: size,
					letterSpacing: `${lerp(0.42, 0.06, track)}em`,
					color: C.white,
					whiteSpace: 'pre',
				}}
			>
				{letters.map((ch, i) => {
					const d = Math.abs(i - mid) * 0.045;
					const p = E.outExpo(range(t, start + d, start + d + 0.6));
					return (
						<span
							key={i}
							style={{
								display: 'inline-block',
								opacity: clamp(p * 1.5),
								filter: `blur(${(1 - p) * 16}px)`,
								transform: `translateY(${(1 - p) * 30}px) scale(${1 + (1 - p) * 0.3})`,
							}}
						>
							{ch}
						</span>
					);
				})}
			</div>
			{sweep > 0 && sweep < 1 && (
				<div
					style={{
						position: 'absolute',
						inset: 0,
						display: 'flex',
						fontFamily: F.brand,
						fontWeight: 500,
						fontSize: size,
						letterSpacing: `${lerp(0.42, 0.06, track)}em`,
						whiteSpace: 'pre',
						backgroundImage:
							'linear-gradient(100deg, transparent 0%, transparent 40%, rgba(255,255,255,1) 50%, transparent 60%, transparent 100%)',
						backgroundSize: '250% 100%',
						backgroundPosition: `${lerp(100, 0, E.inOutCubic(sweep))}% 0`,
						WebkitBackgroundClip: 'text',
						backgroundClip: 'text',
						color: 'transparent',
						filter: 'drop-shadow(0 0 18px rgba(255,255,255,0.8))',
					}}
				>
					{MARK}
				</div>
			)}
		</div>
	);
};

const Particles: React.FC<{t: number}> = ({t}) => (
	<>
		{Array.from({length: 46}).map((_, i) => {
			const a = rand(i) * Math.PI * 2;
			const speed = 260 + rand(i + 99) * 620;
			const p = E.outCubic(range(t, 0.02, 2.2));
			const r = p * speed;
			const life = 1 - range(t, 0.4 + rand(i + 7) * 1.2, 2.3);
			const s = 3 + rand(i + 3) * 7;
			return (
				<div
					key={i}
					style={{
						position: 'absolute',
						left: 540 + Math.cos(a) * r - s / 2,
						top: 900 + Math.sin(a) * r * 0.8 - s / 2,
						width: s,
						height: s,
						borderRadius: '50%',
						background: i % 3 === 0 ? '#fff' : ['#FF8A3D', '#FF3D77', '#B44CFF', '#39C6FF'][i % 4],
						opacity: clamp(life) * 0.9,
						boxShadow: '0 0 12px rgba(255,255,255,0.6)',
					}}
				/>
			);
		})}
	</>
);

export const Reveal: React.FC = () => {
	const t = useTime();
	const flash = 1 - E.outCubic(range(t, 0, 0.35));
	const ring = sp(t, 0, {damping: 11, stiffness: 90});
	const pulse = 1 + Math.sin(t * 3.2) * 0.03;
	const meet = E.outExpo(range(t, REVEAL.vo - 0.05, REVEAL.vo + 0.45));
	const sub = E.outExpo(range(t, 1.0, 1.6));
	const camera = 1.12 - E.outCubic(range(t, 0, 2.4)) * 0.12;

	return (
		<AbsoluteFill>
			<Backdrop intensity={0.9} />
			<GlowRing x={540} y={900} size={1180 * ring * pulse} opacity={0.85} rotate={t * 60} blur={60} thickness={0.14} />
			<GlowRing x={540} y={900} size={760 * ring} opacity={0.35} rotate={-t * 80} blur={90} thickness={0.2} />
			<Particles t={t} />
			<AbsoluteFill style={{transform: `scale(${camera})`, alignItems: 'center'}}>
				<div
					style={{
						position: 'absolute',
						top: 700,
						fontFamily: F.serif,
						fontStyle: 'italic',
						fontSize: 96,
						color: 'rgba(245,245,247,0.85)',
						opacity: meet,
						transform: `translateY(${(1 - meet) * 40}px)`,
						filter: `blur(${(1 - meet) * 12}px)`,
					}}
				>
					Meet
				</div>
				<div style={{position: 'absolute', top: 828}}>
					<Wordmark t={t} start={0.02} sweepAt={1.05} />
				</div>
				<div
					style={{
						position: 'absolute',
						top: 1010,
						fontFamily: F.text,
						fontWeight: 500,
						fontSize: 27,
						letterSpacing: '0.34em',
						color: C.grey,
						opacity: sub,
						transform: `translateY(${(1 - sub) * 20}px)`,
					}}
				>
					CREATIVE & BRANDING AGENCY
				</div>
				<div
					style={{
						position: 'absolute',
						top: 1060,
						height: 3,
						width: 120 * sub,
						backgroundImage: AI_GRADIENT,
						borderRadius: 2,
						opacity: sub,
					}}
				/>
			</AbsoluteFill>
			<AbsoluteFill style={{background: '#fff', opacity: flash}} />
			<Grain />
		</AbsoluteFill>
	);
};
