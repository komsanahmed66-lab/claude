import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, E, F, clamp, range, useTime} from '../lib';
import {QUESTION} from '../timeline';
import {Backdrop, GlowRing, GradientText, Grain} from '../ui';

type Wd = {text: string; line: number; accent?: boolean};
const WORDS: Wd[] = [
	{text: 'What', line: 0},
	{text: 'if', line: 0},
	{text: 'your', line: 0},
	{text: 'whole', line: 1},
	{text: 'brand', line: 1},
	{text: 'lived', line: 1},
	{text: 'under', line: 2},
	{text: 'one', line: 3, accent: true},
	{text: 'roof?', line: 3, accent: true},
];

export const Question: React.FC = () => {
	const t = useTime();
	const at = (i: number) => QUESTION.vo + QUESTION.words[i] - 0.06;

	const push = 1 + E.outCubic(range(t, 0, QUESTION.zoom)) * 0.07;
	const z = E.inExpo(range(t, QUESTION.zoom, 2.98));
	const zoom = push * (1 + z * 13);
	const flash = range(t, 2.82, 3.0);

	const dot = 1 - E.inCubic(range(t, 0, 0.3));
	const accentOn = range(t, at(7), at(7) + 0.5);

	const lines = [0, 1, 2, 3].map((l) => WORDS.map((w, i) => ({...w, i})).filter((w) => w.line === l));

	return (
		<AbsoluteFill>
			<Backdrop intensity={0.6} />
			<GlowRing x={540} y={1120} size={1100} opacity={accentOn * 0.55 * (1 - z)} rotate={t * 50} blur={70} />
			<AbsoluteFill
				style={{
					transform: `scale(${zoom})`,
					transformOrigin: '540px 1120px',
					filter: `blur(${z * 26}px)`,
				}}
			>
				<div
					style={{
						position: 'absolute',
						top: 600,
						left: 0,
						right: 0,
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'center',
						gap: 4,
					}}
				>
					{lines.map((ws, l) => (
						<div
							key={l}
							style={{
								display: 'flex',
								gap: l === 3 ? 30 : 26,
								fontFamily: l === 3 ? F.serif : F.display,
								fontStyle: l === 3 ? 'italic' : 'normal',
								fontWeight: l === 3 ? 400 : 750,
								fontSize: l === 3 ? 230 : 116,
								letterSpacing: l === 3 ? '-0.01em' : '-0.045em',
								lineHeight: l === 3 ? '250px' : '134px',
								color: C.white,
							}}
						>
							{ws.map((w) => {
								const p = E.outExpo(range(t, at(w.i), at(w.i) + 0.5));
								return (
									<span
										key={w.i}
										style={{
											display: 'inline-block',
											opacity: clamp(p * 1.6),
											transform: `translateY(${(1 - p) * 70}px) scale(${1 + (1 - p) * (w.accent ? 0.4 : 0.15)})`,
											filter: `blur(${(1 - p) * 22}px)`,
										}}
									>
										{w.accent ? <GradientText shift={t * 30}>{w.text}</GradientText> : w.text}
									</span>
								);
							})}
						</div>
					))}
				</div>
			</AbsoluteFill>

			{dot > 0 && (
				<div
					style={{
						position: 'absolute',
						left: 531,
						top: 951,
						width: 18,
						height: 18,
						borderRadius: '50%',
						background: '#fff',
						boxShadow: '0 0 40px 12px rgba(255,255,255,0.6)',
						transform: `scale(${dot})`,
					}}
				/>
			)}
			<AbsoluteFill style={{background: '#fff', opacity: flash}} />
			<Grain />
		</AbsoluteFill>
	);
};
