import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, E, F, clamp, lerp, rand, range, sp, useTime} from '../lib';
import {CHIP_TIMES, HOOK, word} from '../timeline';
import {Backdrop, Cursor, GradientText, Grain, Glyph, glass, pressAt} from '../ui';

// ---------- headline phrases, word-synced to the voice ----------

type Line = {words: [string, number][]; serif?: boolean};
type Phrase = {clip: number; lines: Line[]};

const PHRASES: Phrase[] = [
	{
		clip: 1,
		lines: [
			{words: [['Thinking', 0], ['of', 1]]},
			{words: [['starting', 2], ['a', 3]]},
			{words: [['business?', 4]], serif: true},
		],
	},
	{
		clip: 2,
		lines: [
			{words: [['Want', 0], ['it', 1], ['positioned', 2]]},
			{words: [['as', 3], ['a', 4]]},
			{words: [['global', 5], ['brand?', 6]], serif: true},
		],
	},
	{
		clip: 3,
		lines: [
			{words: [["But", 0], ["don't", 1], ['know', 2]]},
			{words: [['where', 3], ['to', 4]]},
			{words: [['start?', 5]], serif: true},
		],
	},
];

const Headline: React.FC<{t: number}> = ({t}) => (
	<>
		{PHRASES.map((ph, pi) => {
			const first = word(ph.clip, 0) - 0.08;
			const next = pi < PHRASES.length - 1 ? word(PHRASES[pi + 1].clip, 0) - 0.12 : HOOK.collapse + 0.05;
			const out = E.inExpo(range(t, next - 0.16, next + 0.04));
			if (t < first || out >= 1) return null;
			return (
				<div
					key={pi}
					style={{
						position: 'absolute',
						left: 0,
						right: 0,
						top: 250,
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'center',
						opacity: 1 - out,
						transform: `translateY(${-out * 90}px)`,
						filter: out > 0 ? `blur(${out * 18}px)` : undefined,
					}}
				>
					{ph.lines.map((ln, li) => (
						<div
							key={li}
							style={{
								display: 'flex',
								gap: ln.serif ? 34 : 26,
								fontFamily: ln.serif ? F.serif : F.display,
								fontStyle: ln.serif ? 'italic' : 'normal',
								fontWeight: ln.serif ? 400 : 750,
								fontSize: ln.serif ? 176 : 100,
								lineHeight: ln.serif ? '190px' : '114px',
								letterSpacing: ln.serif ? '-0.01em' : '-0.045em',
								color: C.white,
							}}
						>
							{ln.words.map(([w, wi]) => {
								const p = E.outExpo(range(t, word(ph.clip, wi) - 0.06, word(ph.clip, wi) + 0.44));
								return (
									<span
										key={wi}
										style={{
											display: 'inline-block',
											opacity: clamp(p * 1.6),
											transform: `translateY(${(1 - p) * 60}px) scale(${1 + (1 - p) * (ln.serif ? 0.35 : 0.14)})`,
											filter: `blur(${(1 - p) * 20}px)`,
										}}
									>
										{ln.serif ? <GradientText shift={t * 30 + wi * 10}>{w}</GradientText> : w}
									</span>
								);
							})}
						</div>
					))}
				</div>
			);
		})}
	</>
);

// ---------- search bar ----------

const BAR = {x: 90, y: 900, w: 900, h: 128};
const Q1 = 'how to start a business';
const Q2 = 'how to build a global brand';

const typed = (text: string, t: number, [a, b]: [number, number]) => text.slice(0, Math.round(text.length * range(t, a, b)));

const SearchBar: React.FC<{t: number}> = ({t}) => {
	const inP = sp(t, HOOK.barIn, {damping: 16, stiffness: 140});
	const selected = t >= HOOK.selectAll && t < HOOK.selectAll + 0.16;
	let text = '';
	if (t < HOOK.selectAll + 0.16) text = typed(Q1, t, HOOK.type1);
	else text = typed(Q2, t, HOOK.type2);
	const typing = (t > HOOK.type1[0] && t < HOOK.type1[1]) || (t > HOOK.type2[0] && t < HOOK.type2[1]);
	const caret = typing || Math.floor(t * 2.4) % 2 === 0;
	const press = pressAt(t, [HOOK.enter]);
	const glow = range(t, HOOK.enter, HOOK.enter + 0.1) * (1 - range(t, HOOK.enter + 0.1, HOOK.enter + 0.6));
	return (
		<div
			style={{
				position: 'absolute',
				left: BAR.x,
				top: BAR.y,
				width: BAR.w,
				height: BAR.h,
				...glass(BAR.h / 2, 1.2),
				boxShadow: `inset 0 1.5px 0 rgba(255,255,255,0.25), 0 40px 90px rgba(0,0,0,0.6), 0 0 ${80 * glow}px rgba(255,255,255,${0.5 * glow})`,
				display: 'flex',
				alignItems: 'center',
				padding: '0 44px',
				gap: 26,
				boxSizing: 'border-box',
				opacity: clamp(inP * 1.5),
				transform: `scale(${(0.85 + inP * 0.15) * (1 - press * 0.03)})`,
			}}
		>
			<Glyph name="search" size={50} color={C.grey} stroke={2.2} />
			<div style={{position: 'relative', display: 'flex', alignItems: 'center', fontFamily: F.text, fontWeight: 500, fontSize: 46, letterSpacing: '-0.01em', whiteSpace: 'nowrap'}}>
				{text.length === 0 && t < HOOK.type1[0] ? (
					<span style={{color: 'rgba(245,245,245,0.35)'}}>Search</span>
				) : (
					<span
						style={{
							color: selected ? '#0A0A0A' : C.white,
							background: selected ? 'rgba(255,255,255,0.92)' : 'transparent',
							borderRadius: 6,
							padding: selected ? '0 4px' : 0,
						}}
					>
						{text}
					</span>
				)}
				{caret && <div style={{width: 3.5, height: 54, background: C.white, marginLeft: 4, borderRadius: 2}} />}
			</div>
			<div
				style={{
					marginLeft: 'auto',
					padding: '10px 18px',
					borderRadius: 16,
					border: '1.5px solid rgba(255,255,255,0.22)',
					fontFamily: F.text,
					fontWeight: 600,
					fontSize: 26,
					color: press > 0 ? '#0A0A0A' : C.grey,
					background: press > 0 ? `rgba(255,255,255,${press})` : 'transparent',
				}}
			>
				↵
			</div>
		</div>
	);
};

// ---------- wireframe globe ----------

const Globe: React.FC<{t: number; cx: number; cy: number; r: number; opacity: number}> = ({t, cx, cy, r, opacity}) => {
	const rot = t * 0.55;
	const tilt = 0.22;
	const lats = [-60, -30, 0, 30, 60];
	const meridians = Array.from({length: 8}, (_, i) => (i / 8) * Math.PI);
	const cities = Array.from({length: 26}, (_, i) => ({lat: (rand(i + 40) - 0.5) * 2.4, lon: rand(i + 80) * Math.PI * 2}));
	return (
		<svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity}}>
			<defs>
				<radialGradient id="globe-fill" cx="0.4" cy="0.35" r="0.75">
					<stop offset="0" stopColor="#fff" stopOpacity={0.1} />
					<stop offset="1" stopColor="#fff" stopOpacity={0} />
				</radialGradient>
			</defs>
			<circle cx={cx} cy={cy} r={r} fill="url(#globe-fill)" stroke="rgba(255,255,255,0.5)" strokeWidth={2} />
			{lats.map((la) => {
				const phi = (la * Math.PI) / 180;
				return (
					<ellipse
						key={la}
						cx={cx}
						cy={cy - r * Math.sin(phi) * Math.cos(tilt)}
						rx={r * Math.cos(phi)}
						ry={r * Math.cos(phi) * tilt}
						fill="none"
						stroke="rgba(255,255,255,0.22)"
						strokeWidth={1.5}
					/>
				);
			})}
			{meridians.map((m, i) => {
				const a = m + rot;
				return (
					<ellipse
						key={i}
						cx={cx}
						cy={cy}
						rx={Math.abs(Math.sin(a)) * r}
						ry={r}
						fill="none"
						stroke="rgba(255,255,255,0.2)"
						strokeWidth={1.5}
					/>
				);
			})}
			{cities.map((c, i) => {
				const a = c.lon + rot;
				const z = Math.cos(c.lat) * Math.cos(a);
				if (z < 0) return null;
				const x = cx + r * Math.cos(c.lat) * Math.sin(a);
				const y = cy - r * Math.sin(c.lat) * Math.cos(tilt) + r * Math.cos(c.lat) * Math.cos(a) * Math.sin(tilt) * 0.3;
				const tw = 0.5 + 0.5 * Math.sin(t * 4 + i);
				return <circle key={i} cx={x} cy={y} r={3 + tw * 2.5} fill="#fff" opacity={0.35 + z * 0.65} />;
			})}
		</svg>
	);
};

// ---------- the question storm ----------

const QUESTIONS = [
	'Logo?',
	'Brand name?',
	'Positioning?',
	'Website?',
	'Packaging?',
	'Pricing?',
	'Audience?',
	'Instagram?',
	'Photographer?',
	'Story?',
	'Ads?',
	'Fonts?',
	'Colours?',
	'Launch plan?',
	'Competitors?',
	'Where do I start?',
];

const CHIP_POS = [
	{x: 250, y: 1120},
	{x: 800, y: 1110},
	{x: 540, y: 1250},
	{x: 200, y: 1330},
	{x: 860, y: 1300},
	{x: 420, y: 1440},
	{x: 760, y: 1470},
	{x: 230, y: 1560},
	{x: 600, y: 1620},
	{x: 900, y: 1640},
	{x: 330, y: 1730},
	{x: 720, y: 1790},
	{x: 140, y: 1440},
	{x: 960, y: 1460},
	{x: 480, y: 1080},
	{x: 540, y: 1520},
];

const Chips: React.FC<{t: number}> = ({t}) => (
	<>
		{QUESTIONS.map((q, i) => {
			const at = CHIP_TIMES[i];
			if (t < at) return null;
			const p = sp(t, at, {damping: 11, stiffness: 210});
			const pos = CHIP_POS[i];
			const ox = 540;
			const oy = BAR.y + BAR.h / 2;
			const jitter = range(t, HOOK.chips, HOOK.collapse) * 6;
			const x = lerp(ox, pos.x, p) + Math.sin(t * 9 + i * 2) * jitter;
			const y = lerp(oy, pos.y, p) + Math.cos(t * 8 + i) * jitter + Math.sin(t * 1.3 + i) * 10;
			const rot = (rand(i + 3) - 0.5) * 14;
			const big = i === QUESTIONS.length - 1;
			return (
				<div
					key={q}
					style={{
						position: 'absolute',
						left: x,
						top: y,
						transform: `translate(-50%, -50%) rotate(${rot * p}deg) scale(${0.3 + p * 0.7})`,
						opacity: clamp(p * 2),
						padding: big ? '24px 40px' : '18px 32px',
						...glass(40, big ? 1.6 : 1.1),
						background: big ? 'rgba(245,245,245,0.95)' : glass(40, 1.1).background,
						fontFamily: F.text,
						fontWeight: 600,
						fontSize: big ? 44 : 36,
						color: big ? '#0A0A0A' : C.white,
						whiteSpace: 'nowrap',
					}}
				>
					{q}
				</div>
			);
		})}
	</>
);

// ---------- scene ----------

export const Hook: React.FC = () => {
	const t = useTime();
	const col = E.inExpo(range(t, HOOK.collapse, HOOK.collapse + 0.32));
	const shakeAmp = 16 * range(t, HOOK.chips, HOOK.collapse) * (1 - col);
	const sx = Math.sin(t * 61) * shakeAmp + Math.sin(t * 37) * shakeAmp * 0.5;
	const sy = Math.cos(t * 53) * shakeAmp * 0.7;
	const push = 1 + range(t, 0, HOOK.collapse) * 0.06;
	const globeIn = E.outCubic(range(t, word(2, 5) - 0.25, word(2, 5) + 0.5));

	const btn = sp(t, HOOK.button, {damping: 12, stiffness: 170});
	const hover = E.outCubic(range(t, HOOK.hover, HOOK.hover + 0.25));
	const press = pressAt(t, [HOOK.click]);
	const blow = E.inCubic(range(t, HOOK.click + 0.02, 8.4));

	return (
		<AbsoluteFill>
			<Backdrop intensity={0.8} />
			<AbsoluteFill
				style={{
					transform: `translate(${sx}px, ${sy}px) scale(${push * (1 - col)})`,
					transformOrigin: '540px 1080px',
					filter: col > 0.01 ? `blur(${col * 24}px)` : undefined,
					opacity: 1 - col * 0.6,
				}}
			>
				<Globe t={t} cx={540} cy={1450} r={300} opacity={globeIn * 0.9} />
				<Headline t={t} />
				<SearchBar t={t} />
				<Chips t={t} />
			</AbsoluteFill>

			{/* Start here */}
			{t >= HOOK.button && (
				<div
					style={{
						position: 'absolute',
						left: 540 - 310,
						top: 1080 - 80,
						width: 620,
						height: 160,
						transform: `scale(${btn * (1 + hover * 0.04) * (1 - press * 0.06) * (1 + blow * 0.5)})`,
						opacity: clamp(btn * 2),
					}}
				>
					<div style={{position: 'absolute', inset: -40, borderRadius: 120, background: 'rgba(255,255,255,0.5)', filter: 'blur(50px)', opacity: 0.25 + hover * 0.35 + blow}} />
					<div
						style={{
							position: 'absolute',
							inset: 0,
							borderRadius: 80,
							background: '#F5F5F5',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							gap: 22,
							fontFamily: F.display,
							fontWeight: 700,
							fontSize: 60,
							letterSpacing: '-0.02em',
							color: '#0A0A0A',
							boxShadow: '0 30px 80px rgba(0,0,0,0.6)',
						}}
					>
						Start here
						<div style={{transform: `translateX(${hover * 10}px)`}}>
							<Glyph name="arrow" size={58} color="#0A0A0A" stroke={2.6} />
						</div>
					</div>
				</div>
			)}
			<Cursor
				t={t}
				keys={[
					{t: HOOK.cursorIn, x: 980, y: 1960},
					{t: HOOK.hover, x: 640, y: 1110},
					{t: HOOK.click - 0.08, x: 612, y: 1104},
					{t: 8.6, x: 612, y: 1104},
				]}
				clicks={[HOOK.click]}
				show={[HOOK.cursorIn, 8.45]}
			/>
			<AbsoluteFill style={{background: '#fff', opacity: blow}} />
			<Grain />
		</AbsoluteFill>
	);
};
