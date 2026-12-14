import type { Dictionary } from './types';

// Source: copy/copy-en.md. Keep in sync with that file (npm run check:copy).
export const en: Dictionary = {
  meta: {
    title: 'House Brace — Private Concierge in Egypt',
    description:
      'Private jets, helicopters, chauffeurs, convoys, hotels and villas, yachts and the desert. One call, no limits.',
  },
  whatsappInterest: "Hello House Brace, I'm interested in: {item}",
  nav: { home: 'Home', house: 'The House', services: 'Services', journeys: 'Journeys', menu: 'Menu', close: 'Close', next: 'Next', discover: 'Discover' },
  cover: { label: 'Private concierge · Egypt' },
  manifesto: {
    heading: 'For the few who / expect *everything.*',
    line: 'One house · One call · No limits',
  },
  about: {
    eyebrow: 'Your private friend in Egypt',
    heading: 'Not for / *everyone.*',
    paragraphs: [
      'House Brace is a private concierge in Egypt. By choice, we take on only a few guests at a time.',
      'We look after celebrities, artists and VIP guests. With us, Egypt feels like home: one call, and everything is already arranged.',
      'Think of us as your trusted friend in Egypt. Anything, anytime, with complete discretion.',
    ],
  },
  host: {
    eyebrow: 'Your personal host',
    heading: 'You dream. / *We arrange.*',
    withYou: { title: 'With you', text: 'From landing to farewell, every step of the trip.' },
    sos: { title: 'Your SOS', text: 'One call or one message away, 24/7. *Handled in minutes.*' },
  },
  index: {
    eyebrow: 'Every option, one house',
    heading: 'Everything, / *handled.*',
    items: {
      jets: { number: '01', title: 'Private Jets' },
      helicopters: { number: '02', title: 'Helicopters' },
      chauffeur: { number: '03', title: 'Private Chauffeurs' },
      convoys: { number: '04', title: 'Convoys' },
      stays: { number: '05', title: 'Hotels & Villas' },
      yacht: { number: '06', title: 'Yachts' },
      desert: { number: '07', title: 'The Desert' },
      afterdark: { number: '08', title: 'After Dark' },
    },
  },
  services: {
    jets: {
      number: 'N° 01',
      title: 'Private *Jets*',
      lines: ['Charter, any route', 'VIP terminal', 'Fast track, both ways'],
    },
    helicopters: {
      number: 'N° 02',
      title: '*Helicopters*',
      lines: ['City to coast', 'Desert transfers', 'Aerial tours'],
    },
    chauffeur: {
      number: 'N° 03',
      title: 'Private / *Chauffeurs*',
      lines: ['Rolls-Royce, Maybach and more', 'Day and night', 'Met at the aircraft'],
    },
    convoys: {
      number: 'N° 04',
      title: '*Convoys*',
      lines: ['Maybach fleets', 'G-Class and V-Class', 'Events and delegations', 'Any size · Any line-up'],
    },
    stays: {
      number: 'N° 05',
      title: 'Hotels *& Villas*',
      lines: ['Five-star hotels · Private villas · Staffed homes'],
    },
    yacht: {
      number: 'N° 06',
      title: '*Yachts*',
      lines: ['Any size', 'Any coast', 'Crew and chef'],
    },
    desert: {
      number: 'N° 07',
      title: 'The *Desert*',
      lines: ['Arabian horses · Dune buggies · Dinner under the stars'],
    },
    afterdark: {
      number: 'N° 08',
      title: 'After / *Dark*',
      lines: ['Fine dining', 'Rooftops and lounges', 'Private events'],
    },
  },
  choose: {
    eyebrow: 'Your journey',
    heading: 'Choose your *journey.*',
    line: 'Choose one  ·  Contact us',
    options: {
      discover: { numeral: 'I', title: 'Discover Egypt', subtitle: 'Cairo, Giza and beyond' },
      gouna: { numeral: 'II', title: 'El Gouna', subtitle: 'Lagoons and marina' },
      hurghada: { numeral: 'III', title: 'Hurghada', subtitle: 'Red Sea and islands' },
      northcoast: { numeral: 'IV', title: 'North Coast', subtitle: 'Summer villas by the sea' },
      events: { numeral: 'V', title: 'Events', subtitle: 'Convoys and delegations' },
      measure: { numeral: 'VI', title: 'Made to Measure', subtitle: 'Tell us your dream' },
    },
  },
  closing: { heading: 'Contact us' },
};
