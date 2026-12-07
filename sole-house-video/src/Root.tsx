import React from 'react';
import {Composition} from 'remotion';
import {SoleHouseV2, V2_DURATION} from './v2/SoleHouseV2';
import {FPS, H, W} from './v2/lib';

export const RemotionRoot: React.FC = () => {
	return (
		<Composition id="SoleHouseV2" component={SoleHouseV2} durationInFrames={V2_DURATION} fps={FPS} width={W} height={H} />
	);
};
