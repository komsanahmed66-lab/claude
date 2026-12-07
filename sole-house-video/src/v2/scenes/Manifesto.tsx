import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, EIO, range, useTime} from '../lib';
import {MANI} from '../timeline';
import {Cities, Line, Photo, Rule, WipeUp, X0, display, italic, label} from '../house';
import {Grain} from '../ui';

/**
 * The point. "We build brands that win. And live." over the stone meeting room,
 * then a paper page rises: "Luxury brands are built differently."
 */
export const Manifesto: React.FC = () => {
	const t = useTime();
	const fadeIn = EIO(range(t, 0, 0.5));
	const curtain = EIO(range(t, MANI.curtain[0], MANI.curtain[1]));

	return (
		<AbsoluteFill style={{background: '#000'}}>
			<AbsoluteFill style={{opacity: fadeIn}}>
				<Photo src="meeting-room" t={t} dur={MANI.curtain[1]} zoom={[1.16, 1.05]} pos="46% 50%" shade={0.42} top={0.85} bottom={0.3} />
				<div style={{position: 'absolute', left: X0 - 4, top: 236}}>
					<Line t={t} at={MANI.we - 0.06} style={display(124)}>
						We build
					</Line>
					<Line t={t} at={MANI.brands - 0.06} style={display(124)}>
						brands that
					</Line>
					<Line t={t} at={MANI.win - 0.08} dur={1.0} style={{...italic(310), marginTop: 4, marginLeft: -6}}>
						win.
					</Line>
					<Line t={t} at={MANI.live - 0.08} dur={1.0} style={{...italic(270), marginTop: -30, marginLeft: 180}}>
						&amp; live.
					</Line>
				</div>
				<Grain />
			</AbsoluteFill>

			{curtain > 0 && (
				<WipeUp p={curtain}>
					<AbsoluteFill style={{background: C.paper}}>
						<div style={{position: 'absolute', left: X0 - 4, top: 420}}>
							<Line t={t} at={MANI.luxury - 0.06} style={display(232, C.ink)}>
								Luxury
							</Line>
							<Line t={t} at={MANI.are - 0.3} style={{...display(150, C.ink), marginTop: 10}}>
								brands are
							</Line>
							<Line t={t} at={MANI.built - 0.06} style={{...display(150, C.ink)}}>
								built
							</Line>
							<Line t={t} at={MANI.differently - 0.08} dur={1.0} style={{...italic(212, C.ink), marginTop: 8, marginLeft: -4}}>
								differently.
							</Line>
						</div>
						<Rule t={t} at={MANI.differently + 0.1} x={X0} y={1640} w={1080 - X0 * 2} color="rgba(11,11,11,0.25)" />
						<div style={{position: 'absolute', left: X0, top: 1580, ...label(22, C.inkMute), opacity: EIO(range(t, MANI.differently + 0.2, MANI.differently + 0.8))}}>
							Luxury without borders
						</div>
						<Cities t={t} at={MANI.differently + 0.3} y={1684} color={C.ink} size={22} />
					</AbsoluteFill>
				</WipeUp>
			)}
		</AbsoluteFill>
	);
};
