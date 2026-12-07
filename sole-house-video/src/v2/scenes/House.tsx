import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, EIO, EZ, F, range, useTime} from '../lib';
import {HOUSE, WIPE} from '../timeline';
import {DISCIPLINES} from '../services';
import {Line, WipeUp, X0, display, italic, label} from '../house';
import {Grain} from '../ui';

const ROW_Y = 820;
const ROW_H = 156;
const THUMB = 112;

const COL_Y = 900;
const COL_H = 800;
const GAP = 14;
const COL_W = (1080 - X0 * 2 - GAP * 4) / 5;
const BEAM_Y = COL_Y - 34;
const APEX_Y = BEAM_Y - 170;

/**
 * "Everything your brand needs." The five disciplines as the site numbers them,
 * then "Under one roof.": they stand up as five columns and a roof line is drawn over them.
 */
export const House: React.FC = () => {
	const t = useTime();
	const wipe = EIO(range(t, 0, WIPE));
	const swap = EIO(range(t, HOUSE.swap, HOUSE.swap + 0.35));
	const roof = EIO(range(t, HOUSE.roof, HOUSE.roof + 0.9));
	const out = EIO(range(t, HOUSE.out, HOUSE.out + 0.35));
	const half = 540 - X0 + 10;
	const slope = Math.hypot(half, BEAM_Y - APEX_Y);

	return (
		<WipeUp p={wipe}>
			<AbsoluteFill style={{background: '#000', opacity: 1 - out}}>
				{/* part 1: the list */}
				<div style={{position: 'absolute', inset: 0, opacity: 1 - swap}}>
					<div style={{position: 'absolute', left: X0 - 4, top: 236}}>
						<Line t={t} at={HOUSE.l[0] - 0.06} style={display(134)}>
							Everything
						</Line>
						<Line t={t} at={HOUSE.l[1] - 0.06} style={display(134)}>
							your brand
						</Line>
						<Line t={t} at={HOUSE.l[2] - 0.06} style={{...italic(210), marginTop: 4}}>
							needs.
						</Line>
					</div>
					{DISCIPLINES.map((d, i) => {
						const p = EZ(range(t, HOUSE.rows + i * 0.12, HOUSE.rows + i * 0.12 + 0.9));
						const y = ROW_Y + i * ROW_H;
						return (
							<div key={d.name} style={{position: 'absolute', left: X0, right: X0, top: y, height: ROW_H, opacity: p, transform: `translateY(${(1 - p) * 40}px)`}}>
								<div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 1.5, background: C.line}} />
								<div style={{position: 'absolute', left: 0, top: 48, fontFamily: F.brand, fontVariationSettings: "'opsz' 96", fontSize: 40, color: C.grey}}>
									{String(i + 1).padStart(2, '0')}
								</div>
								<div
									style={{
										position: 'absolute',
										left: 110,
										top: 40,
										fontFamily: F.brand,
										fontVariationSettings: "'opsz' 96",
										fontSize: 60,
										letterSpacing: '-0.015em',
										color: C.white,
										whiteSpace: 'nowrap',
									}}
								>
									{d.name}
								</div>
								<Img
									src={staticFile(`photos/${d.photo}.jpg`)}
									style={{position: 'absolute', right: 0, top: (ROW_H - THUMB) / 2, width: THUMB, height: THUMB, objectFit: 'cover', filter: 'grayscale(1)'}}
								/>
							</div>
						);
					})}
				</div>

				{/* part 2: under one roof */}
				{t > HOUSE.swap && (
					<>
						<div style={{position: 'absolute', left: X0 - 4, top: 236}}>
							<Line t={t} at={HOUSE.under[0] - 0.06} style={display(170)}>
								Under
							</Line>
							<Line t={t} at={HOUSE.under[1] - 0.06} style={{...italic(220), marginTop: 2, marginLeft: 120}}>
								one roof.
							</Line>
						</div>
						<svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
							<g fill="none" stroke={C.white} strokeWidth={2}>
								<path d={`M${X0 - 10} ${BEAM_Y} L540 ${APEX_Y}`} strokeDasharray={slope} strokeDashoffset={slope * (1 - roof)} />
								<path d={`M${1080 - X0 + 10} ${BEAM_Y} L540 ${APEX_Y}`} strokeDasharray={slope} strokeDashoffset={slope * (1 - roof)} />
								<path d={`M${X0 - 10} ${BEAM_Y} H${1080 - X0 + 10}`} strokeDasharray={1100} strokeDashoffset={1100 * (1 - EIO(range(t, HOUSE.roof - 0.2, HOUSE.roof + 0.5)))} />
							</g>
						</svg>
						{DISCIPLINES.map((d, i) => {
							const st = HOUSE.columns + i * 0.08;
							const p = EIO(range(t, st, st + 0.8));
							const x = X0 + i * (COL_W + GAP);
							const n = EZ(range(t, st + 0.5, st + 1.2));
							return (
								<React.Fragment key={d.name}>
									<div style={{position: 'absolute', left: x, top: COL_Y, width: COL_W, height: COL_H, overflow: 'hidden', clipPath: `inset(${(1 - p) * 100}% 0 0 0)`}}>
										<Img
											src={staticFile(`photos/${d.photo}.jpg`)}
											style={{
												width: '100%',
												height: '100%',
												objectFit: 'cover',
												filter: 'grayscale(1) contrast(1.08) brightness(1.05)',
												transform: `scale(${1.25 - 0.15 * EZ(range(t, st, st + 2))})`,
											}}
										/>
									</div>
									<div style={{position: 'absolute', left: x, width: COL_W, top: COL_Y + COL_H + 26, textAlign: 'center', ...label(22, C.grey), opacity: n}}>
										{String(i + 1).padStart(2, '0')}
									</div>
								</React.Fragment>
							);
						})}
					</>
				)}
				<Grain />
			</AbsoluteFill>
		</WipeUp>
	);
};
