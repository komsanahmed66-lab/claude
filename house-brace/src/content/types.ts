/**
 * Text in the dictionaries keeps the markup used in copy/*.md:
 *   *word*   the accent (Bodoni Moda italic; Amiri upright in Arabic)
 *   " / "    a line break in a heading
 * Everything else is rendered exactly as written.
 */
export type RichText = string;

export type Locale = 'en' | 'ar' | 'fr';

export const serviceIds = [
  'jets',
  'helicopters',
  'chauffeur',
  'convoys',
  'stays',
  'yacht',
  'desert',
  'afterdark',
] as const;
export type ServiceId = (typeof serviceIds)[number];

export const journeyIds = ['discover', 'gouna', 'hurghada', 'northcoast', 'events', 'measure'] as const;
export type JourneyId = (typeof journeyIds)[number];

export interface ServiceCopy {
  /** "N° 01" (Arabic: "٠١") */
  number: string;
  title: RichText;
  lines: string[];
}

export interface Founder {
  name: string;
  role: string;
  bio: string;
}

export interface JourneyCopy {
  numeral: string;
  title: string;
  subtitle: string;
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  /** Prefilled WhatsApp message; {item} is replaced by the option's name. */
  whatsappInterest: string;
  /** First line of the WhatsApp message the discovery form prepares. */
  whatsappDiscovery: string;
  /**
   * Interface labels for the menu, page names and links between pages. Not
   * page copy: the contact page and links use closing.heading ("Contact us").
   */
  nav: {
    home: string;
    house: string;
    services: string;
    journeys: string;
    menu: string;
    close: string;
    next: string;
    discover: string;
  };
  cover: { label: string };
  manifesto: { heading: RichText; line: string };
  about: { eyebrow: string; heading: RichText; paragraphs: [string, string, string] };
  /** The House: the idea behind it. */
  idea: { eyebrow: string; heading: RichText; paragraphs: [string, string] };
  /** The House: the founders, in order (photos in content/media.ts). */
  founders: { eyebrow: string; heading: RichText; people: [Founder, Founder] };
  host: {
    eyebrow: string;
    heading: RichText;
    withYou: { title: string; text: RichText };
    sos: { title: string; text: RichText };
  };
  index: {
    eyebrow: string;
    heading: RichText;
    items: Record<ServiceId, { number: string; title: string }>;
  };
  services: Record<ServiceId, ServiceCopy>;
  choose: {
    eyebrow: string;
    heading: RichText;
    line: string;
    options: Record<JourneyId, JourneyCopy>;
  };
  /** Contact page: the discovery meeting form, and what it shows once sent. */
  discovery: {
    eyebrow: string;
    heading: RichText;
    intro: string;
    /** The link to the form at the end of every page. */
    cta: string;
    titleLabel: string;
    /** Forms of address; the thank-you uses the one chosen. */
    titles: string[];
    fields: {
      name: string;
      email: string;
      phone: string;
      interests: string;
      dates: string;
      guests: string;
      time: string;
      notes: string;
    };
    submit: string;
    /** The button while the request is on its way. */
    sending: string;
    note: string;
    /** If the email could not be sent: the same request by email or WhatsApp. */
    failed: { text: string; email: string; whatsapp: string };
    thanks: {
      /** {name} is the guest's name, with their title when they chose one. */
      heading: RichText;
      text: string;
      whatsapp: string;
      close: string;
    };
  };
  closing: { heading: string };
}
