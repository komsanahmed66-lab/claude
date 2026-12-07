import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, EIO, EZ, F, clamp, lerp, range, useTime} from '../lib';
import {CTA} from '../timeline';
import {LOGO_ASPECT, Logo} from '../Logo';
import {Cities, Label, Rule, X0, italic, label} from '../house';
import {Cursor, Glyph, Grain, pressAt} from '../ui';

const LOGO_W = 640;
const LOGO_TOP = 430;
// the site's call to action: a tracked label beside a circle with an arrow
const BTN = {y: 1010, h: 132, w: 760};
const CIRCLE = 108;

export const Cta: React.FC = () => {
	const t = useTime();
	const url = EZ(range(t, CTA.url, CTA.url + 0.9));
	const btn = EZ(range(t, CTA.button, CTA.button + 0.9));
	const hover = EZ(range(t, CTA.hover, CTA.hover + 0.6));
	const press = pressAt(t, [CTA.click]);
	const fill = EIO(range(t, CTA.click + 0.04, CTA.click + 0.6));
	const sent = range(t, CTA.click + 0.3, CTA.click + 0.5);
	const fade = range(t, CTA.end - 0.4, CTA.end);
	const bx = 540 - BTN.w / 2;
	const cx = bx + BTN.w - CIRCLE / 2 - 12; // circle centre
	const cy = BTN.y + BTN.h / 2;
	const fg = sent > 0.5 ? C.ink : C.white;

	return (
		<AbsoluteFill style={{background: '#000'}}>
			<div
				style={{
					position: 'absolute',
					left: 540 - 650,
					top: LOGO_TOP + (LOGO_W * LOGO_ASPECT) / 2 - 650,
					width: 1300,
					height: 1300,
					borderRadius: '50%',
					background: 'radial-gradient(circle, rgba(243,241,236,0.08), transparent 62%)',
				}}
			/>
			<div style={{position: 'absolute', left: 540 - LOGO_W / 2, top: LOGO_TOP}}>
				<Logo width={LOGO_W} t={t} start={CTA.logo} stagger={0.07} letterDur={1.1} dotAt={CTA.dot} sweepAt={CTA.sweep} />
			</div>
			<div
				style={{
					position: 'absolute',
					left: 0,
					right: 0,
					top: LOGO_TOP + LOGO_W * LOGO_ASPECT + 100,
					textAlign: 'center',
					...label(30, C.white),
					letterSpacing: '0.34em',
					opacity: url,
					transform: `translateY(${(1 - url) * 18}px)`,
				}}
			>
				solehouse.co
			</div>

			{/* Book a meeting */}
			<div style={{position: 'absolute', left: bx, top: BTN.y, width: BTN.w, height: BTN.h, opacity: btn, transform: `translateY(${(1 - btn) * 30}px) scale(${1 - press * 0.03})`}}>
				{/* outline pill, then ivory fill growing out of the circle on click */}
				<div style={{position: 'absolute', inset: 0, borderRadius: BTN.h, border: '1.5px solid rgba(243,241,236,0.35)'}} />
				<div
					style={{
						position: 'absolute',
						inset: 0,
						borderRadius: BTN.h,
						background: C.white,
						clipPath: `circle(${fill * 820}px at ${cx - bx}px ${BTN.h / 2}px)`,
					}}
				/>
				<div
					style={{
						position: 'absolute',
						left: 48,
						top: 0,
						height: BTN.h,
						display: 'flex',
						alignItems: 'center',
						fontFamily: F.sans,
						fontWeight: 500,
						fontSize: 34,
						letterSpacing: '0.14em',
						textTransform: 'uppercase',
						color: fg,
					}}
				>
					{sent > 0.5 ? "Let's build yours" : 'Book a meeting'}
				</div>
				{/* circle */}
				<div
					style={{
						position: 'absolute',
						left: cx - bx - CIRCLE / 2,
						top: (BTN.h - CIRCLE) / 2,
						width: CIRCLE,
						height: CIRCLE,
						borderRadius: '50%',
						border: `1.5px solid ${sent > 0.5 ? C.ink : lerp(0, 1, hover) > 0.5 ? C.white : 'rgba(243,241,236,0.4)'}`,
						overflow: 'hidden',
					}}
				>
					<div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: sent > 0.5 ? 'transparent' : C.white, transform: `scale(${hover})`}} />
					<div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `translateX(${hover * 3 * (1 - sent)}px)`}}>
						{sent > 0.5 ? (
							<Glyph name="check" size={40} stroke={2.2} color={C.ink} draw={range(t, CTA.click + 0.4, CTA.click + 0.75)} />
						) : (
							<Glyph name="arrow" size={38} stroke={2} color={hover > 0.5 ? C.ink : C.white} />
						)}
					</div>
				</div>
			</div>

			{/* contact */}
			<Label t={t} at={CTA.contact} style={{position: 'absolute', left: 0, right: 0, top: 1290, textAlign: 'center', ...label(22, C.grey)}}>
				Get in touch
			</Label>
			<div
				style={{
					position: 'absolute',
					left: 0,
					right: 0,
					top: 1336,
					textAlign: 'center',
					...italic(76),
					opacity: EZ(range(t, CTA.contact + 0.1, CTA.contact + 0.9)),
					transform: `translateY(${(1 - EZ(range(t, CTA.contact + 0.1, CTA.contact + 0.9))) * 24}px)`,
				}}
			>
				info@solehouse.co
			</div>
			<Label t={t} at={CTA.contact + 0.25} style={{position: 'absolute', left: 0, right: 0, top: 1452, textAlign: 'center', ...label(20, C.dimGrey)}}>
				Replies within one working day
			</Label>

			<Rule t={t} at={CTA.contact + 0.3} x={X0} y={1690} w={1080 - X0 * 2} />
			<Cities t={t} at={CTA.contact + 0.45} y={1730} color={C.grey} size={22} />

			<Cursor
				t={t}
				keys={[
					{t: CTA.cursorIn, x: 1000, y: 1960},
					{t: CTA.hover + 0.05, x: cx + 10, y: cy + 16},
					{t: CTA.click - 0.08, x: cx + 4, y: cy + 8},
					{t: CTA.click + 1.0, x: cx + 120, y: cy + 520},
				]}
				clicks={[CTA.click]}
				show={[CTA.cursorIn, CTA.click + 0.9]}
			/>
			<Grain />
			<AbsoluteFill style={{background: '#000', opacity: clamp(fade)}} />
		</AbsoluteFill>
	);
};
