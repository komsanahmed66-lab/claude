import React from 'react';
import {C, E, F, clamp, lerp, range, sp} from '../lib';
import {CARD} from '../services';
import {Cursor, pressAt} from '../ui';

export const PACK_CLICK = 1.2;
const BW = 340;
const BH = 470;
const BD = 230;
const INK = '#2A2118';
const CX = CARD.w / 2;
const CY = 420;
const SEG = {x: CX - 260, y: 850, w: 520, h: 104};

const shade = (deg: number) => {
	const c = Math.cos((deg * Math.PI) / 180);
	return clamp(0.5 - c * 0.48, 0, 0.7);
};

const Front: React.FC<{gloss: number; sweep: number}> = ({gloss, sweep}) => (
	<div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
		<div style={{fontFamily: F.text, fontSize: 15, letterSpacing: '0.4em', color: INK, opacity: 0.8}}>N° 01</div>
		<div style={{width: 60, height: 1.5, background: INK, margin: '22px 0', opacity: 0.7}} />
		<div style={{fontFamily: F.brand, fontWeight: 500, fontSize: 80, letterSpacing: '0.08em', color: INK}}>SOLE</div>
		<div style={{fontFamily: F.text, fontSize: 15, letterSpacing: '0.5em', color: INK, marginTop: 8}}>HOUSE BLEND</div>
		<div style={{width: 60, height: 1.5, background: INK, margin: '22px 0', opacity: 0.7}} />
		<div style={{fontFamily: F.serif, fontStyle: 'italic', fontSize: 30, color: INK, opacity: 0.85}}>amber & oud</div>
		<Sheen gloss={gloss} sweep={sweep} />
	</div>
);

const Sheen: React.FC<{gloss: number; sweep: number}> = ({gloss, sweep}) => (
	<>
		<div
			style={{
				position: 'absolute',
				inset: 0,
				background: 'linear-gradient(160deg, rgba(255,255,255,0.22) 0%, transparent 38%, transparent 70%, rgba(255,255,255,0.08) 100%)',
				opacity: gloss,
			}}
		/>
		<div
			style={{
				position: 'absolute',
				inset: 0,
				background: `linear-gradient(115deg, transparent ${sweep * 160 - 40}%, rgba(255,255,255,0.55) ${sweep * 160 - 25}%, transparent ${sweep * 160 - 10}%)`,
				opacity: gloss,
			}}
		/>
	</>
);

export const PackagingDemo: React.FC<{t: number; cursor?: boolean}> = ({t, cursor = true}) => {
	const appear = sp(t, 0.02, {damping: 14, stiffness: 120});
	const ang = -38 + 360 * E.outCubic(range(t, 0.0, 2.4)) + 360 * (1 - appear) * 0.1;
	const gloss = E.outCubic(range(t, PACK_CLICK + 0.02, PACK_CLICK + 0.35));
	const sweep = range(t, PACK_CLICK + 0.05, PACK_CLICK + 0.95);
	const seg = sp(t, PACK_CLICK, {damping: 15, stiffness: 240});
	const press = pressAt(t, [PACK_CLICK]);
	const base = 'linear-gradient(180deg, #F3EBDD, #DCCDB6)';

	const face = (w: number, h: number, transform: string, normal: number, children?: React.ReactNode, bg = base) => (
		<div
			style={{
				position: 'absolute',
				left: -w / 2,
				top: -h / 2,
				width: w,
				height: h,
				transform,
				background: bg,
				border: '1px solid rgba(42,33,24,0.18)',
				backfaceVisibility: 'hidden',
				overflow: 'hidden',
			}}
		>
			{children}
			<div style={{position: 'absolute', inset: 0, background: '#000', opacity: shade(normal)}} />
		</div>
	);

	return (
		<div style={{position: 'absolute', inset: 0}}>
			<div
				style={{
					position: 'absolute',
					left: CX - 230,
					top: CY + BH / 2 + 40,
					width: 460,
					height: 70,
					borderRadius: '50%',
					background: 'radial-gradient(ellipse, rgba(0,0,0,0.85), transparent 70%)',
					filter: 'blur(8px)',
				}}
			/>
			<div
				style={{
					position: 'absolute',
					left: CX,
					top: CY,
					perspective: 1600,
					transform: `scale(${0.6 + appear * 0.4})`,
					opacity: clamp(appear * 2),
				}}
			>
				<div style={{position: 'absolute', transformStyle: 'preserve-3d', transform: `rotateX(-14deg) rotateY(${ang}deg)`}}>
					{face(BW, BH, `translateZ(${BD / 2}px)`, ang, <Front gloss={gloss} sweep={sweep} />)}
					{face(BW, BH, `rotateY(180deg) translateZ(${BD / 2}px)`, ang + 180, <Front gloss={gloss} sweep={sweep} />)}
					{face(
						BD,
						BH,
						`rotateY(90deg) translateZ(${BW / 2}px)`,
						ang + 90,
						<>
							<div
								style={{
									position: 'absolute',
									inset: 0,
									display: 'flex',
									alignItems: 'center',
									justifyContent: 'center',
									fontFamily: F.text,
									fontSize: 16,
									letterSpacing: '0.6em',
									color: INK,
									writingMode: 'vertical-rl',
								}}
							>
								SOLE HOUSE
							</div>
							<Sheen gloss={gloss} sweep={sweep} />
						</>,
					)}
					{face(BD, BH, `rotateY(-90deg) translateZ(${BW / 2}px)`, ang - 90, <Sheen gloss={gloss} sweep={sweep} />)}
					{face(BW, BD, `rotateX(90deg) translateZ(${BH / 2}px)`, 90, <Sheen gloss={gloss} sweep={sweep} />, 'linear-gradient(180deg, #FAF4EA, #E8DCC8)')}
				</div>
			</div>

			{/* Matte | Gloss segmented control */}
			<div
				style={{
					position: 'absolute',
					left: SEG.x,
					top: SEG.y,
					width: SEG.w,
					height: SEG.h,
					borderRadius: SEG.h / 2,
					background: 'rgba(255,255,255,0.08)',
					border: '1.5px solid rgba(255,255,255,0.12)',
					opacity: range(t, 0.35, 0.6),
					transform: `translateY(${(1 - E.outExpo(range(t, 0.35, 0.8))) * 30}px)`,
				}}
			>
				<div
					style={{
						position: 'absolute',
						top: 8,
						left: lerp(8, SEG.w / 2, seg),
						width: SEG.w / 2 - 8,
						height: SEG.h - 16,
						borderRadius: (SEG.h - 16) / 2,
						background: '#F5F5F7',
						transform: `scale(${1 - press * 0.05})`,
						boxShadow: '0 6px 20px rgba(0,0,0,0.4)',
					}}
				/>
				{['Matte', 'Gloss'].map((l, i) => (
					<div
						key={l}
						style={{
							position: 'absolute',
							top: 0,
							left: (i * SEG.w) / 2,
							width: SEG.w / 2,
							height: SEG.h,
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							fontFamily: F.text,
							fontWeight: 600,
							fontSize: 36,
							color: (i === 0 ? 1 - seg : seg) > 0.5 ? '#0A0A0A' : C.white,
						}}
					>
						{l}
					</div>
				))}
			</div>

			{cursor && (
				<Cursor
					t={t}
					keys={[
						{t: 0.5, x: 880, y: 1150},
						{t: PACK_CLICK - 0.06, x: SEG.x + SEG.w * 0.75 + 6, y: SEG.y + SEG.h / 2 + 8},
						{t: 2.4, x: SEG.x + SEG.w * 0.8, y: SEG.y + 220},
					]}
					clicks={[PACK_CLICK]}
					show={[0.5, 2.25]}
				/>
			)}
		</div>
	);
};
