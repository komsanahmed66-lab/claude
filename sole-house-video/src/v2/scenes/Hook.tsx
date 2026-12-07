import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, E, F, clamp, range, sp, useTime} from '../lib';
import {HOOK, NOTIF_TIMES} from '../timeline';
import {AppIcon, Backdrop, Cursor, GlyphName, GradientText, Glyph, glass, pressAt} from '../ui';

type N = {app: string; msg: string; colors: [string, string]; glyph: GlyphName; when: string};

const NOTIFS: N[] = [
	{app: 'Designer', msg: 'logo_final_v7_REAL_final.ai', colors: ['#FF9F0A', '#FF375F'], glyph: 'pen', when: 'now'},
	{app: 'Video Editor', msg: 'Need 3 more days for the edit…', colors: ['#5E5CE6', '#BF5AF2'], glyph: 'play', when: 'now'},
	{app: 'Ads Manager', msg: "Budget's gone. Results? Unclear.", colors: ['#30D158', '#0A84FF'], glyph: 'chart', when: '1m'},
	{app: 'Print Shop', msg: 'Your packaging files are the wrong size', colors: ['#FFD60A', '#FF9F0A'], glyph: 'box', when: '2m'},
	{app: 'Web Developer', msg: 'The site is down again', colors: ['#64D2FF', '#0A84FF'], glyph: 'globe', when: '2m'},
	{app: 'Copywriter', msg: 'Who approved this caption??', colors: ['#FF375F', '#BF5AF2'], glyph: 'text', when: '3m'},
	{app: 'Photographer', msg: 'Invoice #0042 is overdue', colors: ['#AC8E68', '#FF9F0A'], glyph: 'camera', when: '4m'},
	{app: 'Designer', msg: 'Can we jump on another call?', colors: ['#FF9F0A', '#FF375F'], glyph: 'pen', when: '5m'},
	{app: 'Social Manager', msg: 'Posting tomorrow. Maybe.', colors: ['#BF5AF2', '#FF375F'], glyph: 'heart', when: '5m'},
	{app: 'Video Editor', msg: 'Wait, which version did you mean?', colors: ['#5E5CE6', '#BF5AF2'], glyph: 'play', when: '6m'},
	{app: 'Ads Manager', msg: "The pixel isn't tracking", colors: ['#30D158', '#0A84FF'], glyph: 'chart', when: '7m'},
	{app: 'Web Developer', msg: 'New quote for revisions attached', colors: ['#64D2FF', '#0A84FF'], glyph: 'globe', when: '8m'},
];

const CARD_H = 170;
const STEP = CARD_H + 22;

const Notification: React.FC<{n: N; t: number; i: number}> = ({n, t, i}) => {
	const enter = sp(t, NOTIF_TIMES[i], {damping: 15, stiffness: 190});
	// pushed down by every notification that arrives after this one
	let push = 0;
	for (let j = i + 1; j < NOTIF_TIMES.length; j++) push += sp(t, NOTIF_TIMES[j], {damping: 18, stiffness: 200});
	const y = 40 + push * STEP + (1 - enter) * -140;
	return (
		<div
			style={{
				position: 'absolute',
				left: 50,
				top: y,
				width: 980,
				height: CARD_H,
				...glass(50),
				background: 'linear-gradient(180deg, rgba(58,58,64,0.92), rgba(36,36,40,0.92))',
				display: 'flex',
				alignItems: 'center',
				padding: '0 34px',
				gap: 28,
				opacity: clamp(enter * 1.5),
				transform: `scale(${0.86 + enter * 0.14})`,
				transformOrigin: 'center top',
			}}
		>
			<AppIcon size={100} colors={n.colors} glyph={n.glyph} />
			<div style={{flex: 1, minWidth: 0}}>
				<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
					<span style={{fontFamily: F.text, fontWeight: 650, fontSize: 36, color: C.white}}>{n.app}</span>
					<span style={{fontFamily: F.text, fontSize: 28, color: C.grey}}>{n.when}</span>
				</div>
				<div
					style={{
						fontFamily: F.text,
						fontSize: 34,
						color: 'rgba(245,245,247,0.82)',
						marginTop: 6,
						whiteSpace: 'nowrap',
						overflow: 'hidden',
						textOverflow: 'ellipsis',
					}}
				>
					{n.msg}
				</div>
			</div>
		</div>
	);
};

const PHRASES = [
	{num: '5', word: 'freelancers.'},
	{num: '5', word: 'group chats.'},
	{num: '0', word: 'progress.'},
];

const BigNumber: React.FC<{t: number}> = ({t}) => {
	const p0 = E.outExpo(range(t, HOOK.phrases[0], HOOK.phrases[0] + 0.45));
	const bump = sp(t, HOOK.phrases[1], {damping: 9, stiffness: 260});
	const roll = E.inOutExpo(range(t, HOOK.phrases[2] - 0.05, HOOK.phrases[2] + 0.35));
	const scale = 1.7 - 0.7 * p0 + Math.sin(bump * Math.PI) * 0.08 + Math.sin(roll * Math.PI) * 0.1;
	const SIZE = 400;
	return (
		<div
			style={{
				height: SIZE,
				overflow: 'hidden',
				opacity: clamp(p0 * 2),
				filter: `blur(${(1 - p0) * 30}px)`,
				transform: `scale(${scale})`,
			}}
		>
			<div style={{transform: `translateY(${-roll * SIZE}px)`}}>
				<div style={{height: SIZE, lineHeight: `${SIZE}px`, color: C.white}}>5</div>
				<div style={{height: SIZE, lineHeight: `${SIZE}px`}}>
					<GradientText shift={t * 40}>0</GradientText>
				</div>
			</div>
		</div>
	);
};

const Words: React.FC<{t: number}> = ({t}) => (
	<div style={{position: 'relative', height: 140, width: 1080}}>
		{PHRASES.map((ph, i) => {
			const start = HOOK.phrases[i];
			const end = HOOK.phrases[i + 1] ?? 99;
			const pin = E.outExpo(range(t, start, start + 0.4));
			const pout = E.inExpo(range(t, end - 0.12, end + 0.08));
			if (pin <= 0 || pout >= 1) return null;
			return (
				<div
					key={i}
					style={{
						position: 'absolute',
						inset: 0,
						textAlign: 'center',
						opacity: clamp(pin * 2) * (1 - pout),
						transform: `translateY(${(1 - pin) * 90 - pout * 90}px) scale(${1 + (1 - pin) * 0.25})`,
						filter: `blur(${(1 - pin) * 20 + pout * 20}px)`,
					}}
				>
					{ph.word}
				</div>
			);
		})}
	</div>
);

export const Hook: React.FC = () => {
	const t = useTime();
	const shake = range(t, 1.6, 3.2) * (1 - range(t, HOOK.click - 0.3, HOOK.click));
	const sx = Math.sin(t * 61) * 9 * shake;
	const sy = Math.cos(t * 47) * 7 * shake;
	const sr = Math.sin(t * 37) * 0.6 * shake;

	// collapse everything into the Clear All button
	const col = E.inExpo(range(t, HOOK.click + 0.02, HOOK.click + 0.42));
	const textOut = E.inCubic(range(t, HOOK.click, HOOK.click + 0.3));

	const pill = sp(t, HOOK.pillIn, {damping: 12, stiffness: 200});
	const pillPress = pressAt(t, [HOOK.click]);
	const pillGone = E.inExpo(range(t, HOOK.click + 0.3, HOOK.click + 0.55));
	const PX = 540;
	const PY = 1185;

	// slow camera drift, pulling back as the chaos builds
	const zoom = 1.02 - range(t, 0, 3.4) * 0.14;

	return (
		<AbsoluteFill>
			<Backdrop intensity={0.8} />
			<AbsoluteFill
				style={{
					transform: `translate(${sx}px, ${sy}px) rotate(${sr}deg) scale(${1 - col})`,
					transformOrigin: `${PX}px ${PY}px`,
					opacity: 1 - col * 0.6,
					filter: `blur(${col * 14}px)`,
				}}
			>
				<div
					style={{
						position: 'absolute',
						inset: 0,
						perspective: 1800,
						WebkitMaskImage: 'linear-gradient(180deg, black 0%, black 52%, transparent 66%)',
						maskImage: 'linear-gradient(180deg, black 0%, black 52%, transparent 66%)',
					}}
				>
					<div
						style={{
							position: 'absolute',
							inset: 0,
							transform: `translateY(40px) rotateX(14deg) rotateZ(-3deg) scale(${zoom})`,
							transformOrigin: '50% 0%',
						}}
					>
						{NOTIFS.map((n, i) => (t >= NOTIF_TIMES[i] - 0.01 ? <Notification key={i} n={n} t={t} i={i} /> : null))}
					</div>
				</div>
			</AbsoluteFill>

			{/* big kinetic type */}
			<div
				style={{
					position: 'absolute',
					left: 0,
					right: 0,
					top: 1260,
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					fontFamily: F.display,
					fontWeight: 800,
					letterSpacing: '-0.05em',
					color: C.white,
					opacity: 1 - textOut,
					transform: `scale(${1 - textOut * 0.15})`,
					filter: `blur(${textOut * 16}px)`,
				}}
			>
				<div style={{fontSize: 400, lineHeight: 1, marginTop: -40}}>
					<BigNumber t={t} />
				</div>
				<div style={{fontSize: 118, lineHeight: '140px', marginTop: -30}}>
					<Words t={t} />
				</div>
			</div>

			{/* Clear All */}
			{t > HOOK.pillIn && (
				<div
					style={{
						position: 'absolute',
						left: PX - 190,
						top: PY - 56,
						width: 380,
						height: 112,
						...glass(56, 1.4),
						background: 'linear-gradient(180deg, rgba(80,80,88,0.95), rgba(52,52,58,0.95))',
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						gap: 16,
						fontFamily: F.text,
						fontWeight: 600,
						fontSize: 40,
						color: C.white,
						transform: `scale(${(0.5 + pill * 0.5) * (1 - pillPress * 0.08) * (1 - pillGone)})`,
						opacity: clamp(pill * 2) * (1 - pillGone),
					}}
				>
					<Glyph name="x" size={34} stroke={2.6} />
					Clear All
				</div>
			)}

			{/* the whole mess collapses into one point of light */}
			{t > HOOK.click + 0.3 && (
				<div
					style={{
						position: 'absolute',
						left: 540 - 9,
						top: 960 - 9,
						width: 18,
						height: 18,
						borderRadius: '50%',
						background: '#fff',
						boxShadow: '0 0 40px 12px rgba(255,255,255,0.6)',
						transform: `translate(${(1 - E.outCubic(range(t, HOOK.click + 0.3, 4.75))) * (PX - 540)}px, ${
							(1 - E.outCubic(range(t, HOOK.click + 0.3, 4.75))) * (PY - 960)
						}px) scale(${range(t, HOOK.click + 0.3, HOOK.click + 0.45)})`,
					}}
				/>
			)}

			<Cursor
				t={t}
				keys={[
					{t: HOOK.cursorIn, x: 1000, y: 1960},
					{t: HOOK.click - 0.08, x: PX + 30, y: PY + 8},
					{t: HOOK.click + 0.5, x: PX + 120, y: PY + 160},
				]}
				clicks={[HOOK.click]}
				show={[HOOK.cursorIn, HOOK.click + 0.55]}
			/>
		</AbsoluteFill>
	);
};
