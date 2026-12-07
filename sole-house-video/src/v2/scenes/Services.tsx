import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {C, E, F, FPS, clamp, range, useTime} from '../lib';
import {CARD, SERVICES} from '../services';
import {DEMO_SPEED, SERVICE_DUR} from '../timeline';
import {Backdrop, GradientText, Grain} from '../ui';
import {BrandingDemo} from '../demos/Branding';
import {PackagingDemo} from '../demos/Packaging';
import {SocialDemo} from '../demos/Social';
import {WebsiteDemo} from '../demos/Website';
import {ContentDemo} from '../demos/Content';
import {AdsDemo} from '../demos/Ads';

export const DEMOS = [BrandingDemo, PackagingDemo, SocialDemo, WebsiteDemo, ContentDemo, AdsDemo];

export const cardStyle = (): React.CSSProperties => ({
	borderRadius: CARD.r,
	background: 'linear-gradient(180deg, rgba(24,24,24,0.97), rgba(11,11,11,0.97))',
	border: '1.5px solid rgba(255,255,255,0.12)',
	boxShadow: 'inset 0 1.5px 0 rgba(255,255,255,0.14), 0 50px 120px rgba(0,0,0,0.6), 0 0 160px rgba(255,255,255,0.05)',
	overflow: 'hidden',
});

export const BackdropTint: React.FC = () => {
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
					background: 'radial-gradient(circle, rgba(255,255,255,0.07) 0%, transparent 62%)',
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
					background: 'radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 62%)',
				}}
			/>
		</AbsoluteFill>
	);
};

/** Shared layout: numbered label, two-line headline, and a card that whips in from the right and out to the left. */
export const Frame: React.FC<{
	num: number;
	label: string;
	line1: string;
	line2: string;
	size1: number;
	size2: number;
	dur: number;
	first?: boolean;
	children: (t: number) => React.ReactNode;
}> = ({num, label, line1, line2, size1, size2, dur, first, children}) => {
	const t = useTime();
	const enter = first ? 1 : E.outExpo(range(t, -0.08, 0.45));
	const exit = E.inExpo(range(t, dur - 0.28, dur));
	const l1 = E.outExpo(range(t, 0.06, 0.5));
	const l2 = E.outExpo(range(t, 0.2, 0.65));
	const lab = E.outExpo(range(t, 0.02, 0.4));
	const textOut = E.inCubic(range(t, dur - 0.26, dur - 0.02));
	const tx = (1 - enter) * 1150 - exit * 1150;
	const ry = (1 - enter) * -38 + exit * 38;

	return (
		<AbsoluteFill>
			<BackdropTint />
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
					opacity: lab * (1 - textOut),
					transform: `translateY(${(1 - lab) * 20 - textOut * 30}px)`,
				}}
			>
				<span style={{color: C.white}}>{String(num).padStart(2, '0')}</span>
				<span style={{opacity: 0.5}}>{'  /  '}</span>
				{label.toUpperCase()}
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
					filter: textOut > 0 ? `blur(${textOut * 14}px)` : undefined,
				}}
			>
				<div
					style={{
						fontFamily: F.display,
						fontWeight: 800,
						fontSize: size1,
						letterSpacing: '-0.05em',
						lineHeight: `${size1 * 1.02}px`,
						color: C.white,
						opacity: clamp(l1 * 1.5),
						transform: `translateY(${(1 - l1) * 80}px) scale(${1 + (1 - l1) * 0.2})`,
						filter: `blur(${(1 - l1) * 20}px)`,
					}}
				>
					{line1}
				</div>
				<div
					style={{
						fontFamily: F.serif,
						fontStyle: 'italic',
						fontSize: size2,
						letterSpacing: '-0.01em',
						lineHeight: `${size2 * 1.05}px`,
						opacity: clamp(l2 * 1.5),
						transform: `translateY(${(1 - l2) * 80}px) scale(${1 + (1 - l2) * 0.2})`,
						filter: `blur(${(1 - l2) * 20}px)`,
					}}
				>
					<GradientText shift={t * 40 + num * 20}>{line2}</GradientText>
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
						...cardStyle(),
						transform: `translateX(${tx}px) rotateY(${ry}deg) scale(${0.92 + 0.08 * enter * (1 - exit)})`,
						filter: exit > 0.01 ? `blur(${exit * 10}px)` : undefined,
					}}
				>
					{children(t)}
				</div>
			</div>
			<Grain />
		</AbsoluteFill>
	);
};

export const Services: React.FC<{numOffset?: number}> = ({numOffset = 2}) => (
	<>
		{SERVICES.map((s, i) => {
			const Demo = DEMOS[i];
			return (
				<Sequence key={s.app} from={Math.round(i * SERVICE_DUR * FPS)} durationInFrames={Math.round(SERVICE_DUR * FPS)}>
					<Frame num={i + 1 + numOffset} label={s.label} line1={s.line1} line2={s.line2} size1={s.size1} size2={s.size2} dur={SERVICE_DUR}>
						{(t) => <Demo t={t * DEMO_SPEED} />}
					</Frame>
				</Sequence>
			);
		})}
	</>
);
