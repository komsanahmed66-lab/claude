import { Bodoni_Moda, Jost } from 'next/font/google';

// Headings. Variable font with the optical-size axis, so large headings get
// Bodoni's fine display hairlines (font-optical-sizing: auto).
// Not preloaded: the first heading is below the fold, and the hero's only
// text is a Jost label.
export const bodoni = Bodoni_Moda({
  subsets: ['latin'],
  weight: 'variable',
  style: ['normal', 'italic'],
  axes: ['opsz'],
  display: 'swap',
  preload: false,
  variable: '--font-bodoni',
});

// Labels and body; 500 for the discovery form's labels and buttons.
export const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  display: 'swap',
  variable: '--font-jost',
});
