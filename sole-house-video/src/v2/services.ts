import type {GlyphName} from './ui';

export const CARD = {x: 70, y: 700, w: 940, h: 1060, r: 64};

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
		colors: ['#FF9F0A', '#FF375F'],
		glyph: 'pen',
		line1: 'Identity',
		line2: 'that sticks.',
		size1: 168,
		size2: 150,
	},
	{
		app: 'Packaging',
		label: 'Packaging Design',
		colors: ['#D8C3A5', '#AC6E3D'],
		glyph: 'box',
		line1: 'Packaging',
		line2: 'that sells.',
		size1: 160,
		size2: 150,
	},
	{
		app: 'Social',
		label: 'Social Media',
		colors: ['#BF5AF2', '#FF375F'],
		glyph: 'heart',
		line1: 'Social',
		line2: 'that grows.',
		size1: 168,
		size2: 150,
	},
	{
		app: 'Websites',
		label: 'Websites & E-commerce',
		colors: ['#64D2FF', '#0A84FF'],
		glyph: 'globe',
		line1: 'Websites',
		line2: 'that convert.',
		size1: 168,
		size2: 146,
	},
	{
		app: 'Content',
		label: 'Content & Production',
		colors: ['#5E5CE6', '#BF5AF2'],
		glyph: 'play',
		line1: 'Content that',
		line2: 'stops the scroll.',
		size1: 140,
		size2: 128,
	},
	{
		app: 'Ads',
		label: 'Media Buying & Ads',
		colors: ['#30D158', '#0A84FF'],
		glyph: 'chart',
		line1: 'Ads that pay',
		line2: 'for themselves.',
		size1: 140,
		size2: 134,
	},
];
