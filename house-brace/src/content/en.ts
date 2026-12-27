import type { Dictionary } from './types';

// Source: copy/copy-en.md. Keep in sync with that file (npm run check:copy).
export const en: Dictionary = {
  meta: {
    title: 'House Brace — Private Concierge in Egypt',
    description:
      'Private jets, helicopters, chauffeurs, convoys, hotels and villas, yachts and the desert. One call, no limits.',
  },
  whatsappInterest: "Hello House Brace, I'm interested in: {item}",
  whatsappDiscovery: 'Hello House Brace, I would like to book a discovery meeting.',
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
  idea: {
    eyebrow: 'Our idea',
    heading: 'The luxury side / of *Egypt.*',
    paragraphs: [
      'A house that can bring you anything you want, within minutes, to the highest standards of luxury.',
      'Egypt was missing a house like this. Many people think it has no luxury of this kind. We are here to show its luxury side, and to let you experience Egypt in ways you never imagined.',
    ],
  },
  founders: {
    eyebrow: 'The founders',
    heading: 'Behind / the *house.*',
    people: [
      {
        name: 'Marwan Zidane',
        role: 'Founder',
        bio: 'Marwan spent three years in luxury concierge in Saint-Tropez, Monaco, Cannes, London and Courchevel. House Brace is his idea: that standard, in Egypt.',
      },
      {
        name: 'Ahmed Komsan',
        role: 'Co-founder',
        bio: 'Ahmed is the founder of Sole House, a luxury brand management firm. For two years he has been creating luxury brands and experiences. When Marwan pitched House Brace, he loved the idea and joined him.',
      },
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
  discovery: {
    eyebrow: 'Discovery meeting',
    heading: 'First, / a *conversation.*',
    intro:
      'Every journey with House Brace begins with a discovery meeting. We tell you everything: what we can arrange for you, how we work, and the payment options. Leave your details and we will be in touch.',
    cta: 'Book a discovery meeting',
    titleLabel: 'Title',
    titles: ['Mr', 'Mrs', 'Ms'],
    fields: {
      name: 'Full name',
      email: 'Email',
      phone: 'Phone / WhatsApp',
      interests: 'Interested in',
      dates: 'Travel dates',
      guests: 'Guests',
      time: 'Best time to meet',
      notes: 'Anything else',
    },
    submit: 'Request my meeting',
    sending: 'Sending…',
    note: 'Your request comes straight to the house.',
    failed: {
      text: 'Your request could not be sent. Please send it by email or WhatsApp instead.',
      email: 'Send by email',
      whatsapp: 'Send on WhatsApp',
    },
    thanks: {
      heading: 'Thank you, / *{name}.*',
      text: 'Your request has reached the house. Your host will be in touch to arrange your discovery meeting.',
      whatsapp: 'Write to us on WhatsApp',
      close: 'Close',
    },
  },
  closing: { heading: 'Contact us' },
};
