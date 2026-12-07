import type {GlyphName} from './ui';

export const CARD = {x: 70, y: 700, w: 940, h: 1060, r: 64};

/** every app icon is the same graphite tile: the brand is black & white */
const MONO: [string, string] = ['#3A3A3A', '#121212'];

export type ServiceDef = {
	app: string;
	label: string;
	colors: [string, string];
	glyph: GlyphName;
	line1: string;
	line2: string;
	size1: number;
	size2: number;
};

export const SERVICES: ServiceDef[] = [
	{
		app: 'Branding',
		label: 'Branding & Identity',
		colors: MONO,
		glyph: 'pen',
		line1: 'Identity',
		line2: 'that sticks.',
		size1: 168,
		size2: 150,
	},
	{
		app: 'Packaging',
		label: 'Packaging Design',
		colors: MONO,
		glyph: 'box',
		line1: 'Packaging',
		line2: 'that sells.',
		size1: 160,
		size2: 150,
	},
	{
		app: 'Social',
		label: 'Social Media',
		colors: MONO,
		glyph: 'heart',
		line1: 'Social',
		line2: 'that grows.',
		size1: 168,
		size2: 150,
	},
	{
		app: 'Websites',
		label: 'Websites & E-commerce',
		colors: MONO,
		glyph: 'globe',
		line1: 'Websites',
		line2: 'that convert.',
		size1: 168,
		size2: 146,
	},
	{
		app: 'Content',
		label: 'Content & Production',
		colors: MONO,
		glyph: 'play',
		line1: 'Content that',
		line2: 'stops the scroll.',
		size1: 140,
		size2: 128,
	},
	{
		app: 'Ads',
		label: 'Media Buying & Ads',
		colors: MONO,
		glyph: 'chart',
		line1: 'Ads that pay',
		line2: 'for themselves.',
		size1: 140,
		size2: 134,
	},
];
