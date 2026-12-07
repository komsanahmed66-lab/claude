// The disciplines as solehouse.co lists them. Strategy opens the film on its own, then design,
// then these four, each with its demo, its photograph from the site and one quiet line.

/** demo card, authored at this size; frames place it scaled */
export const CARD = {x: 70, y: 700, w: 940, h: 1060, r: 30};

export type ServiceDef = {
	label: string;
	photo: string;
	word: string;
	line: string;
	size1: number;
	size2: number;
};

export const SERVICES: ServiceDef[] = [
	{label: 'Branding & Identity', photo: 'service-branding', word: 'Identity', line: 'built to be chosen.', size1: 176, size2: 104},
	{label: 'Websites & E-commerce', photo: 'service-websites', word: 'Websites', line: 'your flagship, online.', size1: 170, size2: 96},
	{label: 'Content & Production', photo: 'service-content', word: 'Content', line: 'worth stopping for.', size1: 176, size2: 104},
	{label: 'Media Buying', photo: 'service-media', word: 'Ads', line: 'spend that returns.', size1: 220, size2: 104},
];

/** the five disciplines, as numbered on the site, for the "under one roof" list */
export const DISCIPLINES = [
	{name: 'Strategy & Consulting', photo: 'service-strategy'},
	{name: 'Branding & Identity', photo: 'service-branding'},
	{name: 'Websites & E-commerce', photo: 'service-websites'},
	{name: 'Content & Production', photo: 'service-content'},
	{name: 'Media Buying', photo: 'service-media'},
];
