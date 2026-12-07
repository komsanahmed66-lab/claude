import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, E, F, clamp, lerp, range, sp, useTime} from '../lib';
import {CARD, SERVICES} from '../services';
import {HOME} from '../timeline';
import {AppIcon, Backdrop, Cursor, Grain, GlowRing, Glyph, pressAt} from '../ui';
import {Wordmark} from './Reveal';

const ICON = 230;
const GAP_X = 80;
const X0 = (1080 - (3 * ICON + 2 * GAP_X)) / 2;
const Y0 = 800;
const ROW = ICON + 140;

export const iconRect = (i: number) => ({x: X0 + (i % 3) * (ICON + GAP_X), y: Y0 + Math.floor(i / 3) * ROW});

export const Home: React.FC = () => {
	const t = useTime();
	const lift = E.inOutCubic(range(t, 0, 0.45));
	const open = E.inOutQuint(range(t, HOME.open, 1.2));
	const press = pressAt(t, [HOME.click]);
	const tgt = iconRect(0);

	return (
		<AbsoluteFill>
			<Backdrop intensity={0.9} />
			<GlowRing x={540} y={lerp(900, 420, lift)} size={lerp(1180, 640, lift)} opacity={0.85 - lift * 0.55} rotate={t * 60 + 144} blur={60} />
			<div
				style={{
					position: 'absolute',
					left: 0,
					right: 0,
					top: lerp(828, 360, lift),
					display: 'flex',
					justifyContent: 'center',
					transform: `scale(${lerp(1, 0.62, lift)})`,
					transformOrigin: '50% 0%',
					opacity: 1 - open,
				}}
			>
				<Wordmark t={t + 3} start={0} />
			</div>

			{SERVICES.map((s, i) => {
				if (i === 0) return null;
				const r = iconRect(i);
				const pop = sp(t, 0.06 + i * 0.05, {damping: 11, stiffness: 210});
				return (
					<div
						key={s.app}
						style={{
							position: 'absolute',
							left: r.x,
							top: r.y,
							width: ICON,
							display: 'flex',
							flexDirection: 'column',
							alignItems: 'center',
							opacity: clamp(pop * 2) * (1 - open),
							transform: `scale(${pop * (1 - open * 0.25)})`,
							filter: `blur(${open * 10}px)`,
						}}
					>
						<AppIcon size={ICON} colors={s.colors} glyph={s.glyph} />
						<div style={{marginTop: 22, fontFamily: F.text, fontWeight: 550, fontSize: 34, color: C.white}}>{s.app}</div>
					</div>
				);
			})}

			{/* Branding icon expands into the service card */}
			{(() => {
				const s = SERVICES[0];
				const pop = sp(t, 0.06, {damping: 11, stiffness: 210});
				const x = lerp(tgt.x, CARD.x, open);
				const y = lerp(tgt.y, CARD.y, open);
				const w = lerp(ICON, CARD.w, open);
				const h = lerp(ICON, CARD.h, open);
				return (
					<>
						<div
							style={{
								position: 'absolute',
								left: x,
								top: y,
								width: w,
								height: h,
								borderRadius: lerp(ICON * 0.24, CARD.r, open),
								background: `linear-gradient(145deg, ${s.colors[0]}, ${s.colors[1]})`,
								transform: `scale(${pop * (1 - press * 0.08)})`,
								boxShadow: '0 30px 70px rgba(0,0,0,0.5)',
								overflow: 'hidden',
							}}
						>
							<div
								style={{
									position: 'absolute',
									inset: 0,
									background: 'linear-gradient(180deg, rgba(22,22,26,0.98), rgba(12,12,14,0.98))',
									opacity: E.outCubic(range(t, HOME.open, 1.12)),
								}}
							/>
							<div
								style={{
									position: 'absolute',
									left: w / 2 - ICON * 0.26,
									top: h / 2 - ICON * 0.26,
									opacity: 1 - range(t, HOME.open, HOME.open + 0.15),
								}}
							>
								<Glyph name={s.glyph} size={ICON * 0.52} stroke={2} />
							</div>
						</div>
						<div
							style={{
								position: 'absolute',
								left: tgt.x,
								top: tgt.y + ICON + 22,
								width: ICON,
								textAlign: 'center',
								fontFamily: F.text,
								fontWeight: 550,
								fontSize: 34,
								color: C.white,
								opacity: clamp(pop * 2) * (1 - range(t, HOME.open, HOME.open + 0.1)),
							}}
						>
							{s.app}
						</div>
					</>
				);
			})()}

			<Cursor
				t={t}
				keys={[
					{t: HOME.cursorIn, x: 940, y: 1900},
					{t: HOME.click - 0.06, x: tgt.x + ICON * 0.55, y: tgt.y + ICON * 0.55},
					{t: 1.2, x: tgt.x + ICON * 0.7, y: tgt.y + ICON * 0.9},
				]}
				clicks={[HOME.click]}
				show={[HOME.cursorIn, 1.05]}
			/>
			<Grain />
		</AbsoluteFill>
	);
};
