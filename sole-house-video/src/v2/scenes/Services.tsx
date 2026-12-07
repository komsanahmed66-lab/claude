import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {C, EIO, EZ, FPS, range, useTime} from '../lib';
import {CARD, SERVICES} from '../services';
import {DEMO_SPEED, SERVICE_DUR, WIPE} from '../timeline';
import {Grain} from '../ui';
import {Label, Line, Photo, WipeUp, X0, display, italic, label} from '../house';
import {BrandingDemo} from '../demos/Branding';
import {WebsiteDemo} from '../demos/Website';
import {ContentDemo} from '../demos/Content';
import {AdsDemo} from '../demos/Ads';

export const DEMOS = [BrandingDemo, WebsiteDemo, ContentDemo, AdsDemo];

/** smoked glass over the photograph; solid ink when the frame is on paper */
export const cardStyle = (solid = false): React.CSSProperties => ({
	borderRadius: CARD.r,
	background: solid ? '#0B0B0B' : 'rgba(9,9,9,0.64)',
	backdropFilter: solid ? undefined : 'blur(30px)',
	border: `1.5px solid ${solid ? 'rgba(243,241,236,0.08)' : 'rgba(243,241,236,0.18)'}`,
	boxShadow: solid ? '0 50px 110px rgba(11,11,11,0.28)' : '0 40px 120px rgba(0,0,0,0.55)',
	overflow: 'hidden',
});

const CARD_SCALE = 0.86;
const CARD_Y = 760;

/**
 * One chapter: numbered label, an uppercase headline with an italic second line, and the demo card,
 * over one of the site's photographs (or on paper). The whole frame wipes up over the previous one.
 */
export const Frame: React.FC<{
	num: number;
	label: string;
	line1: string;
	line2: string;
	size1: number;
	size2: number;
	words: [number, number];
	dur: number;
	photo?: string;
	pos?: string;
	paper?: boolean;
	children: (t: number) => React.ReactNode;
}> = ({num, label: lab, line1, line2, size1, size2, words, dur, photo, pos, paper, children}) => {
	const t = useTime();
	const wipe = EIO(range(t, 0, WIPE));
	const card = EZ(range(t, 0.22, 1.15));
	const fg = paper ? C.ink : C.white;
	const cw = CARD.w * CARD_SCALE;

	return (
		<WipeUp p={wipe}>
			{paper ? (
				<AbsoluteFill style={{background: C.paper}} />
			) : (
				<Photo src={photo!} t={t} dur={dur + WIPE} zoom={[1.16, 1.04]} pos={pos} shade={0.42} top={0.82} bottom={0.55} />
			)}
			<Label t={t} at={0.12} style={{position: 'absolute', left: X0, top: 150, ...label(24, paper ? C.inkMute : 'rgba(243,241,236,0.72)')}}>
				{String(num).padStart(2, '0')}
				<span style={{opacity: 0.6}}>{'  —  '}</span>
				{lab}
			</Label>
			<div style={{position: 'absolute', left: X0 - 4, top: 214}}>
				<Line t={t} at={Math.max(0.08, words[0] - 0.06)} style={display(size1, fg)}>
					{line1}
				</Line>
				<Line t={t} at={Math.max(0.2, words[1] - 0.06)} style={{...italic(size2, fg), marginTop: 10, marginLeft: 6}}>
					{line2}
				</Line>
			</div>

			<div
				style={{
					position: 'absolute',
					left: (1080 - cw) / 2,
					top: CARD_Y,
					width: CARD.w,
					height: CARD.h,
					transformOrigin: '0 0',
					transform: `translateY(${(1 - card) * 140}px) scale(${CARD_SCALE})`,
					opacity: Math.min(1, card * 1.6),
					...cardStyle(paper),
				}}
			>
				{children(t)}
			</div>
			<Grain />
		</WipeUp>
	);
};

export const Services: React.FC = () => (
	<>
		{SERVICES.map((s, i) => {
			const Demo = DEMOS[i];
			return (
				<Sequence key={s.word} from={Math.round(i * SERVICE_DUR * FPS)} durationInFrames={Math.round((SERVICE_DUR + WIPE) * FPS)}>
					<Frame
						num={i + 3}
						label={s.label}
						line1={s.word}
						line2={s.line}
						size1={s.size1}
						size2={s.size2}
						words={[0.14, 0.5]}
						dur={SERVICE_DUR}
						photo={s.photo}
					>
						{(t) => <Demo t={t * DEMO_SPEED} />}
					</Frame>
				</Sequence>
			);
		})}
	</>
);
