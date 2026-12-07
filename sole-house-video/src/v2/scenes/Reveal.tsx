import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, EIO, EZ, lerp, range, useTime} from '../lib';
import {REVEAL} from '../timeline';
import {LOGO_ASPECT, Logo} from '../Logo';
import {Label, label} from '../house';
import {Grain} from '../ui';

const LOGO_W = 720;
const LOGO_TOP = 960 - (LOGO_W * LOGO_ASPECT) / 2;

/** Out of the doorway's light: the wordmark rises letter by letter on black. */
export const Reveal: React.FC = () => {
	const t = useTime();
	const light = 1 - EIO(range(t, REVEAL.white[0], REVEAL.white[1]));
	const camera = lerp(1.07, 1.0, EZ(range(t, 0, 2.4)));
	const out = EIO(range(t, REVEAL.out, 2.4));
	const rule = EIO(range(t, REVEAL.labels + 0.1, REVEAL.labels + 1.0));

	return (
		<AbsoluteFill style={{background: '#000'}}>
			{/* the last of the light, as a soft glow behind the mark */}
			<div
				style={{
					position: 'absolute',
					left: 540 - 700,
					top: 960 - 700,
					width: 1400,
					height: 1400,
					borderRadius: '50%',
					background: 'radial-gradient(circle, rgba(243,241,236,0.10), rgba(243,241,236,0.03) 40%, transparent 66%)',
					opacity: 1 - out,
				}}
			/>
			<AbsoluteFill style={{transform: `scale(${camera})`, opacity: 1 - out, filter: out > 0 ? `blur(${out * 12}px)` : undefined}}>
				<Label t={t} at={REVEAL.labels} style={{position: 'absolute', left: 0, right: 0, top: LOGO_TOP - 130, textAlign: 'center', ...label(26, C.grey)}}>
					Creative &amp; Branding House
				</Label>
				<div style={{position: 'absolute', left: 540 - LOGO_W / 2, top: LOGO_TOP}}>
					<Logo width={LOGO_W} t={t} start={REVEAL.logo} stagger={0.075} letterDur={1.2} dotAt={REVEAL.dot} sweepAt={REVEAL.sweep} />
				</div>
				<div
					style={{
						position: 'absolute',
						left: 540 - 60 * rule,
						top: LOGO_TOP + LOGO_W * LOGO_ASPECT + 96,
						width: 120 * rule,
						height: 1.5,
						background: 'rgba(243,241,236,0.45)',
					}}
				/>
				<Label
					t={t}
					at={REVEAL.labels + 0.15}
					style={{position: 'absolute', left: 0, right: 0, top: LOGO_TOP + LOGO_W * LOGO_ASPECT + 130, textAlign: 'center', ...label(26, C.grey)}}
				>
					New Cairo, Egypt
				</Label>
			</AbsoluteFill>
			<Grain />
			<AbsoluteFill style={{background: C.white, opacity: light}} />
		</AbsoluteFill>
	);
};
