import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {FPS, fontCss, range} from './lib';
import {MUSIC, SCENES, SFX, TOTAL, VO, WIPE} from './timeline';
import {Hook} from './scenes/Hook';
import {Reveal} from './scenes/Reveal';
import {Manifesto} from './scenes/Manifesto';
import {Design, Strategy} from './scenes/Pillars';
import {Services} from './scenes/Services';
import {House} from './scenes/House';
import {Cta} from './scenes/Cta';

export const V2_DURATION = Math.round(TOTAL * FPS);

const voiceActive = (sec: number) => {
	let a = 0;
	for (const v of VO) a = Math.max(a, range(sec, v.at - 0.12, v.at) * (1 - range(sec, v.at + v.len, v.at + v.len + 0.25)));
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
		const duck = 1 - voiceActive(sec) * 0.5;
		const fin = fadeIn > 0 ? range(sec, from, from + fadeIn) : 1;
		const fout = 1 - range(sec, fadeOut[0], fadeOut[1]);
		return base * duck * fin * fout;
	};
	return (
		<Sequence from={f(from)} durationInFrames={f(until - from)} name={`music ${from}`}>
			<Audio src={staticFile('music2/bass100.wav')} loop volume={(fr) => vol(fr) * 0.95} />
			<Audio src={staticFile('music2/drums100.wav')} loop volume={(fr) => vol(fr) * 0.55} />
		</Sequence>
	);
};

/** scenes the next one wipes up over: they keep playing underneath during the wipe */
const WIPED_OVER: string[] = ['manifesto', 'strategy', 'design', 'services'];

const SCENE_LIST: [keyof typeof SCENES, React.FC][] = [
	['hook', Hook],
	['reveal', Reveal],
	['manifesto', Manifesto],
	['strategy', Strategy],
	['design', Design],
	['services', Services],
	['house', House],
	['cta', Cta],
];

export const SoleHouseV2: React.FC = () => {
	return (
		<AbsoluteFill style={{background: '#000'}}>
			<style>{fontCss}</style>

			{SCENE_LIST.map(([key, Scene]) => (
				<Sequence key={key} from={f(SCENES[key].start)} durationInFrames={f(SCENES[key].dur + (WIPED_OVER.includes(key) ? WIPE : 0))} name={key}>
					<Scene />
				</Sequence>
			))}

			{/* ---- audio ---- */}
			<MusicBed from={0} until={MUSIC.hookEnd} base={0.5} fadeIn={0.4} fadeOut={[MUSIC.hookEnd - 0.3, MUSIC.hookEnd]} />
			<MusicBed from={MUSIC.reenter} until={TOTAL} base={0.58} fadeOut={[MUSIC.fadeOutStart, TOTAL]} />

			{VO.map((v) => (
				<Sequence key={v.file} from={f(v.at)} durationInFrames={f(v.len + 0.1)} name={v.file}>
					<Audio src={staticFile(`vo3/${v.file}.wav`)} volume={1} />
				</Sequence>
			))}

			{SFX.map((s, i) => (
				<Sequence key={i} from={Math.max(0, f(s.at))} durationInFrames={f(s.dur ?? 6)} name={s.file}>
					<Audio src={staticFile(`sfx2/${s.file}.wav`)} volume={s.vol ?? 1} playbackRate={s.rate ?? 1} />
				</Sequence>
			))}
		</AbsoluteFill>
	);
};
