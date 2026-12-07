import React from 'react';
import {AI_CONIC, C, E, F, clamp, fmtK, lerp, rand, range, sp} from '../lib';
import {CARD} from '../services';
import {Cursor, GradientText, Glyph} from '../ui';

const TILE = 262;
const GAP = 10;
const X0 = (CARD.w - (3 * TILE + 2 * GAP)) / 2;
const Y0 = 300;
const TAPS = [0.95, 1.08];
const PALETTES: [string, string][] = [
	['#8A8A8A', '#2E2E2E'],
	['#1C1C1C', '#3A3A3A'],
	['#EDEDEB', '#B8B8B5'],
	['#5E5E5E', '#A8A8A8'],
	['#262626', '#6A6A6A'],
	['#0E0E0E', '#4A4A4A'],
	['#9A9A9A', '#3E3E3E'],
	['#3A3A3A', '#141414'],
	['#D6D6D4', '#7A7A7A'],
];

const Tile: React.FC<{i: number; p: number}> = ({i, p}) => {
	const [a, b] = PALETTES[i];
	const kind = i % 3;
	return (
		<div
			style={{
				position: 'absolute',
				left: X0 + (i % 3) * (TILE + GAP),
				top: Y0 + Math.floor(i / 3) * (TILE + GAP),
				width: TILE,
				height: TILE,
				borderRadius: 18,
				overflow: 'hidden',
				background: `linear-gradient(${120 + i * 30}deg, ${a}, ${b})`,
				transform: `scale(${0.7 + p * 0.3})`,
				opacity: clamp(p * 1.5),
			}}
		>
			{kind === 0 && (
				<div style={{position: 'absolute', left: 60, top: 60, width: 142, height: 142, borderRadius: '50%', border: '3px solid rgba(255,255,255,0.75)'}} />
			)}
			{kind === 1 && (
				<div
					style={{
						position: 'absolute',
						inset: 0,
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						fontFamily: F.brand,
						fontSize: 96,
						color: 'rgba(255,255,255,0.9)',
					}}
				>
					{['S', 'H', 'N°'][Math.floor(i / 3)]}
				</div>
			)}
			{kind === 2 && (
				<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 100 + rand(i) * 60, background: 'rgba(0,0,0,0.25)'}} />
			)}
		</div>
	);
};

export const SocialDemo: React.FC<{t: number; cursor?: boolean}> = ({t, cursor = true}) => {
	const head = E.outExpo(range(t, 0.05, 0.5));
	const count = lerp(1204, 24812, E.outExpo(range(t, 1.1, 2.1)));
	const heart = sp(t, TAPS[1], {damping: 8, stiffness: 260});
	const heartOut = range(t, 1.65, 1.95);
	const pill = sp(t, 1.65, {damping: 13, stiffness: 200});
	const hx = X0 + TILE + GAP + TILE / 2;
	const hy = Y0 + TILE + GAP + TILE / 2;

	return (
		<div style={{position: 'absolute', inset: 0}}>
			<div style={{position: 'absolute', left: 54, top: 54, opacity: head, transform: `translateY(${(1 - head) * 30}px)`}}>
				<div style={{width: 150, height: 150, borderRadius: '50%', background: AI_CONIC, padding: 6, transform: `rotate(${t * 40}deg)`}}>
					<div
						style={{
							width: '100%',
							height: '100%',
							borderRadius: '50%',
							background: '#0E0E10',
							border: '5px solid #0E0E10',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							transform: `rotate(${-t * 40}deg)`,
							fontFamily: F.brand,
							fontSize: 54,
							color: C.white,
						}}
					>
						YB
					</div>
				</div>
			</div>
			<div style={{position: 'absolute', left: 240, top: 66, opacity: head}}>
				<div style={{display: 'flex', alignItems: 'center', gap: 12, fontFamily: F.text, fontWeight: 700, fontSize: 42, color: C.white}}>
					yourbrand
					<div style={{width: 36, height: 36, borderRadius: '50%', background: '#F5F5F5', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
						<Glyph name="check" size={24} stroke={3.2} color="#0A0A0A" />
					</div>
				</div>
				<div style={{display: 'flex', gap: 40, marginTop: 18, fontFamily: F.text, fontSize: 28, color: C.grey}}>
					<span>
						<b style={{color: C.white}}>48</b> posts
					</span>
					<span>
						<b style={{color: C.white}}>{fmtK(count)}</b> followers
					</span>
				</div>
			</div>
			<div
				style={{
					position: 'absolute',
					left: 240,
					top: 196,
					padding: '10px 24px',
					borderRadius: 30,
					background: 'rgba(255,255,255,0.12)',
					border: '1.5px solid rgba(255,255,255,0.5)',
					fontFamily: F.text,
					fontWeight: 600,
					fontSize: 28,
					color: C.green,
					transform: `scale(${pill})`,
					transformOrigin: 'left center',
					opacity: clamp(pill * 2),
				}}
			>
				▲ +23.6K this month
			</div>

			{PALETTES.map((_, i) => (
				<Tile key={i} i={i} p={sp(t, 0.15 + i * 0.045, {damping: 13, stiffness: 220})} />
			))}

			{/* double-tap heart */}
			{t > TAPS[1] && (
				<div
					style={{
						position: 'absolute',
						left: hx - 110,
						top: hy - 110,
						width: 220,
						height: 220,
						transform: `scale(${heart * (1 + heartOut * 0.3)})`,
						opacity: 1 - heartOut,
						filter: 'drop-shadow(0 10px 30px rgba(255,255,255,0.45))',
					}}
				>
					<svg viewBox="0 0 24 24" width={220} height={220}>
						<path d="M12 21s-8-4.9-8-10.6A4.5 4.5 0 0 1 12 7.8a4.5 4.5 0 0 1 8 2.6C20 16.1 12 21 12 21z" fill="#FFFFFF" />
					</svg>
				</div>
			)}
			{t > TAPS[1] &&
				Array.from({length: 8}).map((_, k) => {
					const a = (k / 8) * Math.PI * 2;
					const p = E.outCubic(range(t, TAPS[1], TAPS[1] + 0.6));
					return (
						<div
							key={k}
							style={{
								position: 'absolute',
								left: hx + Math.cos(a) * 170 * p - 10,
								top: hy + Math.sin(a) * 170 * p - 10,
								width: 20,
								height: 20,
								borderRadius: '50%',
								background: k % 2 ? '#FFFFFF' : '#9A9A9A',
								opacity: 1 - p,
							}}
						/>
					);
				})}

			<div style={{position: 'absolute', right: 54, top: 70, opacity: head}}>
				<GradientText style={{fontFamily: F.text, fontWeight: 700, fontSize: 30}}>Follow</GradientText>
			</div>

			{cursor && (
				<Cursor
					t={t}
					keys={[
						{t: 0.4, x: 860, y: 1150},
						{t: TAPS[0] - 0.06, x: hx + 12, y: hy + 14},
						{t: 2.4, x: hx + 70, y: hy + 160},
					]}
					clicks={TAPS}
					show={[0.4, 2.25]}
				/>
			)}
		</div>
	);
};
