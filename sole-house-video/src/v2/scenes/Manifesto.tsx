import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, E, F, clamp, didone, rand, range, useTime} from '../lib';
import {MANI, wordIn} from '../timeline';
import {Backdrop, GradientText, Grain} from '../ui';

const w6 = (i: number) => wordIn('manifesto', 6, i);
const w8 = (i: number) => wordIn('manifesto', 8, i);

const Word: React.FC<{t: number; at: number; children: React.ReactNode; rise?: number}> = ({t, at, children, rise = 50}) => {
	const p = E.outExpo(range(t, at - 0.06, at + 0.45));
	return (
		<span
			style={{
				display: 'inline-block',
				opacity: clamp(p * 1.6),
				transform: `translateY(${(1 - p) * rise}px)`,
				filter: `blur(${(1 - p) * 16}px)`,
			}}
		>
			{children}
		</span>
	);
};

const WinLive: React.FC<{t: number}> = ({t}) => {
	const out = E.inExpo(range(t, MANI.swap, MANI.swap + 0.2));
	const win = E.outExpo(range(t, MANI.win - 0.02, MANI.win + 0.3));
	const winFlash = range(t, MANI.win, MANI.win + 0.05) * (1 - range(t, MANI.win + 0.05, MANI.win + 0.6));
	const live = E.outExpo(range(t, MANI.live - 0.08, MANI.live + 0.5));
	const label = E.outExpo(range(t, 0.05, 0.5));
	if (out >= 1) return null;
	return (
		<AbsoluteFill style={{opacity: 1 - out, transform: `translateY(${-out * 320}px)`, filter: out > 0 ? `blur(${out * 24}px)` : undefined}}>
			{/* light burst behind WIN */}
			<div
				style={{
					position: 'absolute',
					left: 540 - 600,
					top: 900 - 600,
					width: 1200,
					height: 1200,
					borderRadius: '50%',
					background: 'radial-gradient(circle, rgba(255,255,255,0.55) 0%, transparent 60%)',
					opacity: winFlash,
				}}
			/>
			<div
				style={{
					position: 'absolute',
					left: 0,
					right: 0,
					top: 430,
					textAlign: 'center',
					fontFamily: F.text,
					fontWeight: 600,
					fontSize: 28,
					letterSpacing: '0.42em',
					color: C.grey,
					opacity: label,
				}}
			>
				THE POINT
			</div>
			<div
				style={{
					position: 'absolute',
					left: 0,
					right: 0,
					top: 520,
					display: 'flex',
					justifyContent: 'center',
					gap: 22,
					fontFamily: F.display,
					fontWeight: 700,
					fontSize: 76,
					letterSpacing: '-0.035em',
					color: C.white,
				}}
			>
				<Word t={t} at={w6(0)}>We</Word>
				<Word t={t} at={w6(1)}>build</Word>
				<Word t={t} at={w6(2)}>brands</Word>
				<Word t={t} at={w6(3)}>that</Word>
			</div>
			<div
				style={{
					position: 'absolute',
					left: 0,
					right: 0,
					top: 610,
					textAlign: 'center',
					...didone(700),
					fontSize: 400,
					lineHeight: '440px',
					letterSpacing: '-0.02em',
					color: C.white,
					opacity: clamp(win * 3),
					transform: `scale(${1 + (1 - win) * 0.9})`,
					filter: win < 1 ? `blur(${(1 - win) * 30}px)` : undefined,
				}}
			>
				WIN.
			</div>
			<div
				style={{
					position: 'absolute',
					left: 0,
					right: 0,
					top: 1060,
					height: 420,
					overflow: 'hidden',
					textAlign: 'center',
				}}
			>
				<div
					style={{
						...didone(500),
						fontStyle: 'italic',
						fontSize: 330,
						lineHeight: '400px',
						letterSpacing: '-0.01em',
						transform: `translateY(${(1 - live) * 380}px)`,
						opacity: clamp(live * 2),
					}}
				>
					<span style={{color: 'rgba(245,245,245,0.5)', fontSize: 250}}>&amp; </span>
					<GradientText shift={t * 35}>LIVE.</GradientText>
				</div>
			</div>
		</AbsoluteFill>
	);
};

const DIFF = 'differently.';

const Differently: React.FC<{t: number}> = ({t}) => {
	const enter = MANI.swap + 0.1;
	const exit = E.inExpo(range(t, 5.72, 6.0));
	if (t < enter) return null;
	return (
		<AbsoluteFill
			style={{
				transform: `translateX(${-exit * 1150}px) rotateY(${exit * 30}deg)`,
				filter: exit > 0 ? `blur(${exit * 14}px)` : undefined,
			}}
		>
			<div style={{position: 'absolute', left: 0, right: 0, top: 470, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
				<div style={{...didone(600), fontSize: 236, lineHeight: '260px', letterSpacing: '-0.02em', color: C.white}}>
					<Word t={t} at={w8(0)} rise={90}>
						Luxury
					</Word>
				</div>
				<div style={{display: 'flex', gap: 24, marginTop: 30, fontFamily: F.display, fontWeight: 700, fontSize: 92, letterSpacing: '-0.04em', color: C.white}}>
					<Word t={t} at={w8(1)}>brands</Word>
					<Word t={t} at={w8(2)}>are</Word>
					<Word t={t} at={w8(3)}>built</Word>
				</div>
				<div style={{display: 'flex', marginTop: 40, fontFamily: F.serif, fontStyle: 'italic', fontSize: 210, lineHeight: '230px', letterSpacing: '-0.01em'}}>
					{DIFF.split('').map((ch, i) => {
						const st = MANI.differently - 0.08 + i * 0.03;
						const p = E.outExpo(range(t, st, st + 0.75));
						const dx = (rand(i + 11) - 0.5) * 900;
						const dy = (rand(i + 29) - 0.5) * 700;
						const rot = (rand(i + 47) - 0.5) * 160;
						return (
							<span
								key={i}
								style={{
									display: 'inline-block',
									opacity: clamp(p * 2.5),
									transform: `translate(${(1 - p) * dx}px, ${(1 - p) * dy}px) rotate(${(1 - p) * rot}deg) scale(${0.6 + p * 0.4})`,
									filter: p < 1 ? `blur(${(1 - p) * 10}px)` : undefined,
								}}
							>
								<GradientText shift={t * 30 + i * 4}>{ch}</GradientText>
							</span>
						);
					})}
				</div>
			</div>
		</AbsoluteFill>
	);
};

export const Manifesto: React.FC = () => {
	const t = useTime();
	const shake = 22 * (1 - range(t, MANI.win, MANI.win + 0.35)) * (t > MANI.win ? 1 : 0);
	const enter = E.outExpo(range(t, -0.05, 0.4));
	return (
		<AbsoluteFill>
			<Backdrop intensity={0.7} />
			<AbsoluteFill
				style={{
					transform: `translate(${Math.sin(t * 70) * shake}px, ${Math.cos(t * 57) * shake * 0.6}px) scale(${1.04 - enter * 0.04})`,
					opacity: clamp(enter * 1.5),
					perspective: 2200,
				}}
			>
				<WinLive t={t} />
				<Differently t={t} />
			</AbsoluteFill>
			<Grain />
		</AbsoluteFill>
	);
};
