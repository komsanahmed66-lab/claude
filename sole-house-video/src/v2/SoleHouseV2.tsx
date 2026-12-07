import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {FPS, fontCss, range} from './lib';
import {MUSIC, SCENES, SFX, TOTAL, VO} from './timeline';
import {Hook} from './scenes/Hook';
import {Question} from './scenes/Question';
import {Reveal} from './scenes/Reveal';
import {Home} from './scenes/Home';
import {Services} from './scenes/Services';
import {Bento} from './scenes/Bento';
import {Cta} from './scenes/Cta';
import {Vignette} from './ui';

export const V2_DURATION = Math.round(TOTAL * FPS);

// measured lengths of the voice clips (s), used to duck the music under speech
const VO_LEN: Record<string, number> = {
	vo_01: 1.04, vo_02: 1.07, vo_03: 1.07, vo_04: 2.12, vo_05: 1.04, vo_06: 1.23, vo_07: 1.19, vo_08: 1.15,
	vo_09: 1.35, vo_10: 1.48, vo_11: 1.46, vo_12: 0.72, vo_13: 1.31, vo_14: 0.98, vo_15: 0.79, vo_16: 1.3,
};

const voiceActive = (sec: number) => {
	let a = 0;
	for (const v of VO) {
		const len = VO_LEN[v.file] ?? 1;
		a = Math.max(a, range(sec, v.at - 0.12, v.at) * (1 - range(sec, v.at + len, v.at + len + 0.25)));
	}
	return a;
};

const f = (s: number) => Math.round(s * FPS);

const MusicBed: React.FC<{from: number; until: number; base: number; fadeIn?: number; fadeOut: [number, number]}> = ({
	from,
	until,
	base,
	fadeIn = 0,
	fadeOut,
}) => {
	const vol = (frame: number) => {
		const sec = from + frame / FPS;
		const duck = 1 - voiceActive(sec) * 0.45;
		const fin = fadeIn > 0 ? range(sec, from, from + fadeIn) : 1;
		const fout = 1 - range(sec, fadeOut[0], fadeOut[1]);
		return base * duck * fin * fout;
	};
	return (
		<Sequence from={f(from)} durationInFrames={f(until - from)} name={`music ${from}`}>
			<Audio src={staticFile('music2/bass100.wav')} loop volume={(fr) => vol(fr) * 0.95} />
			<Audio src={staticFile('music2/drums100.wav')} loop volume={(fr) => vol(fr) * 0.8} />
		</Sequence>
	);
};

export const SoleHouseV2: React.FC = () => {
	return (
		<AbsoluteFill style={{background: '#050506'}}>
			<style>{fontCss}</style>

			<Sequence from={f(SCENES.hook.start)} durationInFrames={f(SCENES.hook.dur)} name="Hook">
				<Hook />
			</Sequence>
			<Sequence from={f(SCENES.question.start)} durationInFrames={f(SCENES.question.dur)} name="Question">
				<Question />
			</Sequence>
			<Sequence from={f(SCENES.reveal.start)} durationInFrames={f(SCENES.reveal.dur)} name="Reveal">
				<Reveal />
			</Sequence>
			<Sequence from={f(SCENES.home.start)} durationInFrames={f(SCENES.home.dur)} name="Home">
				<Home />
			</Sequence>
			<Sequence from={f(SCENES.services.start)} durationInFrames={f(SCENES.services.dur)} name="Services">
				<Services />
			</Sequence>
			<Sequence from={f(SCENES.bento.start)} durationInFrames={f(SCENES.bento.dur)} name="Bento">
				<Bento />
			</Sequence>
			<Sequence from={f(SCENES.cta.start)} durationInFrames={f(SCENES.cta.dur)} name="CTA">
				<Cta />
			</Sequence>
			<Vignette strength={0.38} />

			{/* ---- audio ---- */}
			<MusicBed from={0} until={MUSIC.hookEnd} base={0.55} fadeOut={[MUSIC.hookEnd - 0.3, MUSIC.hookEnd]} />
			<MusicBed from={MUSIC.reenter} until={TOTAL} base={0.6} fadeOut={[MUSIC.fadeOutStart, TOTAL]} />

			{VO.map((v) => (
				<Sequence key={v.file} from={f(v.at)} durationInFrames={f(3)} name={v.file}>
					<Audio src={staticFile(`vo2/${v.file}.wav`)} volume={1} />
				</Sequence>
			))}

			{SFX.map((s, i) => (
				<Sequence key={i} from={Math.max(0, f(s.at))} durationInFrames={f(6)} name={s.file}>
					<Audio src={staticFile(`sfx2/${s.file}.wav`)} volume={s.vol ?? 1} playbackRate={s.rate ?? 1} />
				</Sequence>
			))}
		</AbsoluteFill>
	);
};
