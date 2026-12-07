import React from 'react';
import {PILLAR_WORDS, SCENES} from '../timeline';
import {StrategyDemo} from '../demos/Strategy';
import {DesignDemo} from '../demos/Design';
import {Frame} from './Services';

export const Strategy: React.FC = () => (
	<Frame
		num={1}
		label="Strategy & Consulting"
		line1="We win by"
		line2="strategy."
		size1={150}
		size2={170}
		words={PILLAR_WORDS.strategy as [number, number]}
		dur={SCENES.strategy.dur}
		photo="service-strategy"
	>
		{(t) => <StrategyDemo t={t} />}
	</Frame>
);

export const Design: React.FC = () => (
	<Frame
		num={2}
		label="Design"
		line1="And"
		line2="design."
		size1={150}
		size2={190}
		words={PILLAR_WORDS.design as [number, number]}
		dur={SCENES.design.dur}
		paper
	>
		{(t) => <DesignDemo t={t} />}
	</Frame>
);
