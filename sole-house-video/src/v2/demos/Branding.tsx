import React from 'react';
import {AI_STOPS, C, E, F, clamp, range, sp} from '../lib';
import {CARD} from '../services';
import {Cursor} from '../ui';

const SW = [
	{c: '#1A1A1A', name: 'Onyx'},
	{c: '#6E6E6E', name: 'Ash'},
	{c: '#B4B4B4', name: 'Stone'},
	{c: '#F4F4F2', name: 'Ivory'},
	{c: '#000000', name: 'Ink'},
];
const SW_SIZE = 112;
const SW_GAP = 34;
const SW_X0 = (CARD.w - (SW.length * SW_SIZE + (SW.length - 1) * SW_GAP)) / 2;
const SW_Y = 880;
const swX = (i: number) => SW_X0 + i * (SW_SIZE + SW_GAP) + SW_SIZE / 2;

const CX = CARD.w / 2;
const CY = 440;
export const BRANDING_CLICK = 1.38;

export const BrandingDemo: React.FC<{t: number; cursor?: boolean}> = ({t, cursor = true}) => {
	const draw = E.inOutCubic(range(t, 0.12, 0.85));
	const mono = E.outExpo(range(t, 0.5, 1.0));
	const fill = E.inOutCubic(range(t, BRANDING_CLICK + 0.02, BRANDING_CLICK + 0.55));
	const guidesOut = range(t, 1.7, 2.1);
	const selected = sp(t, BRANDING_CLICK, {damping: 12, stiffness: 220});

	const Mono = ({color}: {color: string}) => (
		<div
			style={{
				position: 'absolute',
				left: 0,
				width: CARD.w,
				top: CY - 215,
				textAlign: 'center',
				fontFamily: F.brand,
				fontWeight: 500,
				fontSize: 340,
				lineHeight: '400px',
				letterSpacing: '-0.04em',
				color,
			}}
		>
			SH
		</div>
	);

	return (
		<div style={{position: 'absolute', inset: 0}}>
			<div
				style={{
					position: 'absolute',
					inset: 0,
					backgroundImage:
						'linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)',
					backgroundSize: '47px 47px',
					opacity: 1 - guidesOut * 0.6,
				}}
			/>
			<svg width={CARD.w} height={CARD.h} style={{position: 'absolute', inset: 0, opacity: 1 - guidesOut * 0.85}}>
				<defs>
					<linearGradient id="bg-g" x1="0" x2="1" y1="0" y2="1">
						{AI_STOPS.map((s, i) => (
							<stop key={s} offset={i / (AI_STOPS.length - 1)} stopColor={s} />
						))}
					</linearGradient>
				</defs>
				<g fill="none" stroke="url(#bg-g)" strokeWidth={2.5} pathLength={1}>
					<circle cx={CX} cy={CY} r={250} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
					<circle cx={CX - 95} cy={CY} r={155} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} opacity={0.7} />
					<circle cx={CX + 95} cy={CY} r={155} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} opacity={0.7} />
					<path d={`M${CX - 330} ${CY} H${CX + 330}`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} opacity={0.5} />
					<path d={`M${CX} ${CY - 330} V${CY + 330}`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} opacity={0.5} />
					<path
						d={`M${CX - 250} ${CY - 250} L${CX + 250} ${CY + 250} M${CX + 250} ${CY - 250} L${CX - 250} ${CY + 250}`}
						pathLength={1}
						strokeDasharray={1}
						strokeDashoffset={1 - draw}
						opacity={0.3}
					/>
				</g>
			</svg>

			<div style={{opacity: mono, filter: `blur(${(1 - mono) * 20}px)`, transform: `scale(${1.15 - mono * 0.15})`, transformOrigin: `${CX}px ${CY}px`, position: 'absolute', inset: 0}}>
				<Mono color={C.white} />
				<div
					style={{
						position: 'absolute',
						inset: 0,
						clipPath: `circle(${fill * 1250}px at ${swX(3)}px ${SW_Y}px)`,
					}}
				>
					<div style={{position: 'absolute', inset: 0, background: '#F4F4F2'}} />
					<Mono color="#0A0A0A" />
				</div>
			</div>

			<div
				style={{
					position: 'absolute',
					left: 50,
					top: 44,
					fontFamily: F.text,
					fontSize: 26,
					letterSpacing: '0.18em',
					color: C.grey,
					opacity: range(t, 0.3, 0.6),
				}}
			>
				TYPEFACE · DIDONE
			</div>
			<div
				style={{
					position: 'absolute',
					right: 50,
					top: 30,
					fontFamily: F.brand,
					fontSize: 64,
					color: fill > 0.5 ? '#0A0A0A' : C.white,
					opacity: range(t, 0.35, 0.65),
				}}
			>
				Aa
			</div>

			{SW.map((s, i) => {
				const p = sp(t, 0.68 + i * 0.06, {damping: 11, stiffness: 230});
				const isSel = i === 3;
				return (
					<div key={s.name} style={{position: 'absolute', left: swX(i) - SW_SIZE / 2, top: SW_Y - SW_SIZE / 2, width: SW_SIZE, textAlign: 'center'}}>
						<div
							style={{
								width: SW_SIZE,
								height: SW_SIZE,
								borderRadius: '50%',
								background: s.c,
								border: '2px solid rgba(128,128,128,0.55)',
								transform: `scale(${p * (isSel ? 1 + selected * 0.12 : 1)})`,
								boxShadow: isSel ? `0 0 0 ${selected * 6}px #0A0A0A, 0 0 0 ${selected * 11}px rgba(255,255,255,0.9)` : undefined,
							}}
						/>
						<div style={{marginTop: 18, fontFamily: F.text, fontSize: 24, color: C.grey, opacity: clamp(p)}}>{s.name}</div>
					</div>
				);
			})}

			{cursor && (
				<Cursor
					t={t}
					keys={[
						{t: 0.7, x: 860, y: 1130},
						{t: BRANDING_CLICK - 0.06, x: swX(3) + 14, y: SW_Y + 10},
						{t: 2.4, x: swX(3) + 90, y: SW_Y + 120},
					]}
					clicks={[BRANDING_CLICK]}
					show={[0.7, 2.25]}
				/>
			)}
		</div>
	);
};
