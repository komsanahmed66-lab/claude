import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, EIO, range, useTime} from '../lib';
import {DOOR, HOOK} from '../timeline';
import {Cities, Line, Photo, X0, display, italic} from '../house';
import {Cursor, Grain} from '../ui';

const D = 140; // display size for the hook's capitals

/** a shot that dissolves in at `from` and holds until the next one covers it */
const Shot: React.FC<{t: number; from: number; fade?: number; children: React.ReactNode}> = ({t, from, fade = 0.4, children}) => {
	if (t < from) return null;
	return <AbsoluteFill style={{opacity: EIO(range(t, from, from + fade))}}>{children}</AbsoluteFill>;
};

const Head: React.FC<{top?: number; children: React.ReactNode}> = ({top = 236, children}) => (
	<div style={{position: 'absolute', left: X0 - 4, top}}>{children}</div>
);

export const Hook: React.FC = () => {
	const t = useTime();
	const [s1, s2, s3] = HOOK.shots;
	const dive = EIO(range(t, HOOK.dive[0], HOOK.dive[1]));
	const doorOrigin = `${(DOOR.x / 1080) * 100}% ${(DOOR.y / 1920) * 100}%`;
	const flood = EIO(range(t, HOOK.dive[0] + 0.12, HOOK.dive[1]));

	return (
		<AbsoluteFill style={{background: '#000'}}>
			{/* 1 — an idea: a hand writing at a dark desk */}
			<Shot t={t} from={s1} fade={0.7}>
				<Photo src="house-desk" t={t} dur={s2 + 0.4} zoom={[1.14, 1.04]} pos="74% 50%" shade={0.25} />
				<Head>
					<Line t={t} at={HOOK.l1[0] - 0.06} out={s2 - 0.2} style={display(D)}>
						Thinking of
					</Line>
					<Line t={t} at={HOOK.l1[1] - 0.06} out={s2 - 0.17} style={display(D)}>
						starting a
					</Line>
					<Line t={t} at={HOOK.l1[2] - 0.06} out={s2 - 0.14} style={{...italic(200), marginTop: 6}}>
						business?
					</Line>
				</Head>
			</Shot>

			{/* 2 — global: the jet cabin, and the four cities the house works in */}
			<Shot t={t} from={s2}>
				<Photo src="jet" t={t - s2} dur={s3 - s2 + 0.4} zoom={[1.12, 1.03]} pos="70% 50%" shade={0.25} />
				<Head>
					<Line t={t} at={HOOK.l2[0] - 0.06} out={s3 - 0.22} style={display(D)}>
						Want it
					</Line>
					<Line t={t} at={HOOK.l2[1] - 0.06} out={s3 - 0.19} style={display(D)}>
						positioned
					</Line>
					<Line t={t} at={HOOK.l2[1] + 0.34} out={s3 - 0.16} style={display(D)}>
						as a
					</Line>
					<Line t={t} at={HOOK.l2[2] - 0.06} out={s3 - 0.13} style={{...italic(148), marginTop: 6}}>
						global brand?
					</Line>
				</Head>
				<div style={{opacity: 1 - EIO(range(t, s3 - 0.25, s3 + 0.05))}}>
					<Cities t={t} at={HOOK.cities} y={1736} />
				</div>
			</Shot>

			{/* 3 — where to start: a lone figure walking toward a doorway of light, then we go through it */}
			<Shot t={t} from={s3}>
				<Photo
					src="hero-hall"
					t={t - s3}
					dur={HOOK.dive[0] - s3}
					zoom={[1.0, 1.12]}
					origin={doorOrigin}
					shade={0.12}
					top={0.7}
					bottom={0.2}
					extraScale={1 + dive * dive * 7}
				/>
				<div style={{opacity: 1 - dive}}>
					<Head>
						<Line t={t} at={HOOK.l3[0] - 0.06} out={HOOK.l3out} style={display(D)}>
							But don&rsquo;t
						</Line>
						<Line t={t} at={HOOK.l3[0] + 0.34} out={HOOK.l3out + 0.03} style={display(D)}>
							know
						</Line>
						<Line t={t} at={HOOK.l3[1] - 0.06} out={HOOK.l3out + 0.06} style={{...italic(150), marginTop: 6}}>
							where to start?
						</Line>
					</Head>
					<Head>
						<Line t={t} at={HOOK.l4[0] - 0.06} style={display(200)}>
							Start
						</Line>
						<Line t={t} at={HOOK.l4[1] - 0.06} style={{...italic(240), marginTop: -6, marginLeft: 150}}>
							here.
						</Line>
					</Head>
				</div>
				<Cursor
					t={t}
					keys={[
						{t: HOOK.cursorIn, x: 940, y: 1960},
						{t: HOOK.click - 0.1, x: DOOR.x + 6, y: DOOR.y + 8},
						{t: HOOK.dive[1], x: DOOR.x + 6, y: DOOR.y + 8},
					]}
					clicks={[HOOK.click]}
					show={[HOOK.cursorIn, HOOK.dive[0] + 0.12]}
				/>
			</Shot>

			<Grain />
			<AbsoluteFill style={{background: C.white, opacity: flood}} />
		</AbsoluteFill>
	);
};
