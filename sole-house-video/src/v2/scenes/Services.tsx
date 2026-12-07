import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {C, E, F, FPS, clamp, range, useTime} from '../lib';
import {CARD, SERVICES} from '../services';
import {SERVICE_DUR} from '../timeline';
import {Backdrop, GradientText, Grain} from '../ui';
import {BrandingDemo} from '../demos/Branding';
import {PackagingDemo} from '../demos/Packaging';
import {SocialDemo} from '../demos/Social';
import {WebsiteDemo} from '../demos/Website';
import {ContentDemo} from '../demos/Content';
import {AdsDemo} from '../demos/Ads';

export const DEMOS = [BrandingDemo, PackagingDemo, SocialDemo, WebsiteDemo, ContentDemo, AdsDemo];

const hexA = (hex: string, a: number) => {
	const n = parseInt(hex.slice(1), 16);
	return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
};

export const cardStyle = (color: string): React.CSSProperties => ({
	borderRadius: CARD.r,
	background: 'linear-gradient(180deg, rgba(26,26,30,0.97), rgba(12,12,14,0.97))',
	border: '1.5px solid rgba(255,255,255,0.11)',
	boxShadow: `inset 0 1.5px 0 rgba(255,255,255,0.14), 0 50px 120px rgba(0,0,0,0.6), 0 0 140px ${hexA(color, 0.22)}`,
	overflow: 'hidden',
});

const ServiceFrame: React.FC<{i: number}> = ({i}) => {
	const t = useTime();
	const s = SERVICES[i];
	const Demo = DEMOS[i];
	const enter = i === 0 ? 1 : E.outExpo(range(t, -0.08, 0.5));
	const exit = E.inExpo(range(t, SERVICE_DUR - 0.3, SERVICE_DUR));
	const l1 = E.outExpo(range(t, 0.08, 0.55));
	const l2 = E.outExpo(range(t, 0.26, 0.75));
	const label = E.outExpo(range(t, 0.02, 0.4));
	const textOut = E.inCubic(range(t, SERVICE_DUR - 0.28, SERVICE_DUR - 0.02));

	const tx = (1 - enter) * 1150 - exit * 1150;
	const ry = (1 - enter) * -38 + exit * 38;

	return (
		<AbsoluteFill>
			<div style={{position: 'absolute', inset: 0, opacity: 1}}>
				<BackdropTint colors={s.colors} />
			</div>

			<div
				style={{
					position: 'absolute',
					left: 0,
					right: 0,
					top: 168,
					textAlign: 'center',
					fontFamily: F.text,
					fontWeight: 600,
					fontSize: 28,
					letterSpacing: '0.26em',
					color: C.grey,
					opacity: label * (1 - textOut),
					transform: `translateY(${(1 - label) * 20 - textOut * 30}px)`,
				}}
			>
				<GradientText>{String(i + 1).padStart(2, '0')}</GradientText>
				<span style={{opacity: 0.5}}>{'  /  '}</span>
				{s.label.toUpperCase()}
			</div>

			<div
				style={{
					position: 'absolute',
					left: 0,
					right: 0,
					top: 236,
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					opacity: 1 - textOut,
					transform: `translateY(${-textOut * 80}px)`,
					filter: `blur(${textOut * 14}px)`,
				}}
			>
				<div
					style={{
						fontFamily: F.display,
						fontWeight: 800,
						fontSize: s.size1,
						letterSpacing: '-0.05em',
						lineHeight: `${s.size1 * 1.02}px`,
						color: C.white,
						opacity: clamp(l1 * 1.5),
						transform: `translateY(${(1 - l1) * 80}px) scale(${1 + (1 - l1) * 0.2})`,
						filter: `blur(${(1 - l1) * 20}px)`,
					}}
				>
					{s.line1}
				</div>
				<div
					style={{
						fontFamily: F.serif,
						fontStyle: 'italic',
						fontSize: s.size2,
						letterSpacing: '-0.01em',
						lineHeight: `${s.size2 * 1.05}px`,
						opacity: clamp(l2 * 1.5),
						transform: `translateY(${(1 - l2) * 80}px) scale(${1 + (1 - l2) * 0.2})`,
						filter: `blur(${(1 - l2) * 20}px)`,
					}}
				>
					<GradientText shift={t * 40 + i * 20}>{s.line2}</GradientText>
				</div>
			</div>

			<div style={{position: 'absolute', inset: 0, perspective: 2200}}>
				<div
					style={{
						position: 'absolute',
						left: CARD.x,
						top: CARD.y,
						width: CARD.w,
						height: CARD.h,
						...cardStyle(s.colors[0]),
						transform: `translateX(${tx}px) rotateY(${ry}deg) scale(${0.92 + 0.08 * enter * (1 - exit)})`,
						filter: exit > 0.01 ? `blur(${exit * 10}px)` : undefined,
					}}
				>
					<Demo t={t} />
				</div>
			</div>
			<Grain />
		</AbsoluteFill>
	);
};

export const BackdropTint: React.FC<{colors: [string, string]}> = ({colors}) => {
	const t = useTime();
	return (
		<AbsoluteFill style={{background: C.bg}}>
			<Backdrop intensity={0.55} />
			<div
				style={{
					position: 'absolute',
					left: -300 + Math.sin(t * 0.8) * 60,
					top: 300,
					width: 1100,
					height: 1100,
					borderRadius: '50%',
					background: `radial-gradient(circle, ${hexA(colors[0], 0.2)} 0%, transparent 62%)`,
				}}
			/>
			<div
				style={{
					position: 'absolute',
					right: -320 + Math.cos(t * 0.7) * 60,
					top: 900,
					width: 1100,
					height: 1100,
					borderRadius: '50%',
					background: `radial-gradient(circle, ${hexA(colors[1], 0.18)} 0%, transparent 62%)`,
				}}
			/>
		</AbsoluteFill>
	);
};

export const Services: React.FC = () => (
	<>
		{SERVICES.map((s, i) => (
			<Sequence key={s.app} from={Math.round(i * SERVICE_DUR * FPS)} durationInFrames={Math.round(SERVICE_DUR * FPS)}>
				<ServiceFrame i={i} />
			</Sequence>
		))}
	</>
);
