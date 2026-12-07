import React from 'react';
import {C, E, F, clamp, lerp, range, sp} from '../lib';
import {CARD} from '../services';
import {Cursor, Glyph, pressAt} from '../ui';

export const WEB_CLICK = 1.1;
const BTN = {x: 50, y: 860, w: CARD.w - 100, h: 132};

export const WebsiteDemo: React.FC<{t: number; cursor?: boolean}> = ({t, cursor = true}) => {
	const page = E.outExpo(range(t, 0.05, 0.55));
	const hover = range(t, WEB_CLICK - 0.18, WEB_CLICK - 0.05);
	const press = pressAt(t, [WEB_CLICK]);
	const loading = t > WEB_CLICK + 0.04 && t < WEB_CLICK + 0.35;
	const done = E.outCubic(range(t, WEB_CLICK + 0.35, WEB_CLICK + 0.55));
	const check = E.outCubic(range(t, WEB_CLICK + 0.38, WEB_CLICK + 0.65));
	const badge = sp(t, WEB_CLICK + 0.42, {damping: 8, stiffness: 300});
	const toast = sp(t, WEB_CLICK + 0.6, {damping: 15, stiffness: 180});
	const flicker = 1 + Math.sin(t * 23) * 0.04 + Math.sin(t * 37) * 0.03;

	const btnBg = done > 0 ? `rgb(${lerp(245, 8, done)},${lerp(245, 8, done)},${lerp(245, 8, done)})` : `rgb(${lerp(245, 225, hover)},${lerp(245, 225, hover)},${lerp(247, 230, hover)})`;

	return (
		<div style={{position: 'absolute', inset: 0}}>
			{/* browser chrome */}
			<div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 92, borderBottom: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.03)'}}>
				{['#5C5C5C', '#7E7E7E', '#A3A3A3'].map((c, i) => (
					<div key={c} style={{position: 'absolute', left: 40 + i * 36, top: 35, width: 22, height: 22, borderRadius: '50%', background: c}} />
				))}
				<div
					style={{
						position: 'absolute',
						left: CARD.w / 2 - 240,
						top: 20,
						width: 480,
						height: 52,
						borderRadius: 26,
						background: 'rgba(255,255,255,0.08)',
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						gap: 10,
						fontFamily: F.text,
						fontSize: 26,
						color: C.dim,
					}}
				>
					<Glyph name="lock" size={22} color={C.grey} stroke={2.2} />
					yourbrand.com
				</div>
				<div style={{position: 'absolute', right: 44, top: 22}}>
					<Glyph name="cart" size={48} color={C.white} stroke={1.8} />
					<div
						style={{
							position: 'absolute',
							right: -10,
							top: -8,
							width: 32,
							height: 32,
							borderRadius: '50%',
							background: '#F5F5F5',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							fontFamily: F.text,
							fontWeight: 700,
							fontSize: 20,
							color: '#0A0A0A',
							transform: `scale(${badge})`,
						}}
					>
						1
					</div>
				</div>
			</div>

			{/* product */}
			<div style={{opacity: page, transform: `translateY(${(1 - page) * 40}px)`}}>
				<div
					style={{
						position: 'absolute',
						left: 50,
						top: 124,
						width: CARD.w - 100,
						height: 470,
						borderRadius: 36,
						overflow: 'hidden',
						background: 'radial-gradient(ellipse at 50% 40%, #383838 0%, #171717 55%, #120D0A 100%)',
					}}
				>
					<div
						style={{
							position: 'absolute',
							left: '50%',
							top: 120,
							width: 110 * flicker,
							height: 110 * flicker,
							marginLeft: -55 * flicker,
							borderRadius: '50%',
							background: 'radial-gradient(circle, rgba(202,202,202,0.85), transparent 70%)',
							filter: 'blur(10px)',
						}}
					/>
					<div
						style={{
							position: 'absolute',
							left: '50%',
							top: 150,
							width: 26,
							height: 52 * flicker,
							marginLeft: -13,
							borderRadius: '50% 50% 45% 45%',
							background: 'linear-gradient(180deg, #F3F3F3, #C2C2C2)',
						}}
					/>
					<div
						style={{
							position: 'absolute',
							left: '50%',
							top: 205,
							width: 230,
							height: 230,
							marginLeft: -115,
							borderRadius: '28px 28px 36px 36px',
							background: 'linear-gradient(90deg, rgba(255,255,255,0.08), rgba(255,255,255,0.22) 30%, rgba(255,255,255,0.06) 70%)',
							border: '2px solid rgba(255,255,255,0.18)',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
						}}
					>
						<div style={{padding: '18px 28px', background: '#E9E9E6', fontFamily: F.brand, fontSize: 34, letterSpacing: '0.1em', color: '#1A1A1A'}}>SOLE</div>
					</div>
				</div>
				<div style={{position: 'absolute', left: 54, top: 624, fontFamily: F.display, fontWeight: 700, fontSize: 56, letterSpacing: '-0.02em', color: C.white}}>
					Signature Candle
				</div>
				<div style={{position: 'absolute', left: 54, top: 700, fontFamily: F.text, fontSize: 30, color: C.grey}}>Amber & Oud · 220g</div>
				<div style={{position: 'absolute', right: 54, top: 632, fontFamily: F.display, fontWeight: 700, fontSize: 46, color: C.white}}>EGP 850</div>
				<div style={{position: 'absolute', left: 54, top: 770, display: 'flex', gap: 8}}>
					{[0, 1, 2, 3, 4].map((i) => (
						<div key={i} style={{width: 26, height: 26, color: C.white}}>
							<Glyph name="spark" size={26} color={C.white} stroke={2} />
						</div>
					))}
					<span style={{fontFamily: F.text, fontSize: 26, color: C.grey, marginLeft: 10}}>2,481 reviews</span>
				</div>
			</div>

			{/* add to cart */}
			<div
				style={{
					position: 'absolute',
					left: BTN.x,
					top: BTN.y,
					width: BTN.w,
					height: BTN.h,
					borderRadius: BTN.h / 2,
					background: btnBg,
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					gap: 18,
					fontFamily: F.text,
					fontWeight: 650,
					fontSize: 46,
					color: done > 0.5 ? '#fff' : '#0A0A0A',
					transform: `scale(${(1 + hover * 0.015) * (1 - press * 0.05)})`,
					boxShadow: done > 0 ? `0 0 0 3px rgba(255,255,255,${0.9 * done}), 0 0 ${60 * done}px rgba(255,255,255,0.35)` : '0 14px 40px rgba(0,0,0,0.4)',
					opacity: page,
				}}
			>
				{loading ? (
					<div
						style={{
							width: 52,
							height: 52,
							borderRadius: '50%',
							border: '6px solid rgba(0,0,0,0.15)',
							borderTopColor: '#0A0A0A',
							transform: `rotate(${t * 900}deg)`,
						}}
					/>
				) : done > 0 ? (
					<>
						<Glyph name="check" size={56} stroke={3} draw={check} />
						Added to cart
					</>
				) : (
					<>
						<Glyph name="cart" size={48} color="#0A0A0A" stroke={2.2} />
						Add to cart
					</>
				)}
			</div>

			{/* toast */}
			<div
				style={{
					position: 'absolute',
					left: 110,
					top: lerp(-140, 130, toast),
					width: CARD.w - 220,
					height: 112,
					borderRadius: 56,
					background: 'rgba(30,30,34,0.96)',
					border: '1.5px solid rgba(255,255,255,0.14)',
					boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
					display: 'flex',
					alignItems: 'center',
					padding: '0 30px',
					gap: 22,
					opacity: clamp(toast * 2),
				}}
			>
				<div style={{width: 60, height: 60, borderRadius: '50%', background: C.green, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
					<Glyph name="check" size={36} stroke={3.2} color="#0A0A0A" />
				</div>
				<div style={{fontFamily: F.text, fontWeight: 600, fontSize: 32, color: C.white}}>
					New order · <span style={{color: C.green}}>EGP 850</span>
				</div>
			</div>

			{cursor && (
				<Cursor
					t={t}
					keys={[
						{t: 0.45, x: 880, y: 1180},
						{t: WEB_CLICK - 0.07, x: BTN.x + BTN.w * 0.56, y: BTN.y + BTN.h * 0.55},
						{t: 2.4, x: BTN.x + BTN.w * 0.66, y: BTN.y + BTN.h + 100},
					]}
					clicks={[WEB_CLICK]}
					show={[0.45, 2.25]}
				/>
			)}
		</div>
	);
};
