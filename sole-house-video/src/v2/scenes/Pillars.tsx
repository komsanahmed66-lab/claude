import React from 'react';
import {SCENES} from '../timeline';
import {StrategyDemo} from '../demos/Strategy';
import {DesignDemo} from '../demos/Design';
import {Frame} from './Services';

export const Strategy: React.FC = () => (
	<Frame num={1} label="Brand Strategy" line1="We win by" line2="strategy." size1={150} size2={210} dur={SCENES.strategy.dur}>
		{(t) => <StrategyDemo t={t} />}
	</Frame>
);

export const Design: React.FC = () => (
	<Frame num={2} label="Design" line1="And" line2="design." size1={150} size2={230} dur={SCENES.design.dur}>
		{(t) => <DesignDemo t={t} />}
	</Frame>
);
