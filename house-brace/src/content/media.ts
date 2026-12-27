import type { ImageName } from '@/components/Photo';
import manifest from '@/generated/images.json';
import { type ServiceId, serviceIds } from './types';

/**
 * Which photos each section uses. Files live in assets/photos; to change a
 * photo, replace the file with one of the same name (any size or ratio).
 */
export const aboutPhoto: ImageName = 'arrival-maybach-jet';

/**
 * The founders' portraits, in the order of founders.people in the copy. They
 * show once a photo with this name is in assets/photos (e.g.
 * assets/photos/founder-marwan-zidane.jpg); until then the names stand alone.
 */
export const founderPhotos = ['founder-marwan-zidane', 'founder-ahmed-komsan'] as const;

/** A photo's name if that photo exists in assets/, otherwise undefined. */
export function photoIfPresent(name: string): ImageName | undefined {
  return name in manifest ? (name as ImageName) : undefined;
}

/** The photo each menu link shows on desktop while it is hovered. */
export const pagePhotos = {
  home: 'private-jet',
  house: 'arrival-maybach-jet',
  services: 'rolls-royce-night',
  journeys: 'desert-horses',
  contact: 'villa',
} as const satisfies Record<string, ImageName>;

export type ServiceLayout =
  | 'single' // one photo beside the text
  | 'pair' // two photos beside the text
  | 'trio' // one large, two small beside the text
  | 'full' // full-width photo, title over a dark scrim
  | 'row'; // three photos in a row under the text (stacked on mobile)

export interface ServiceMedia {
  /** The service's page: /services/<slug> (/ar/services/<slug>, /fr/services/<slug>). */
  slug: string;
  layout: ServiceLayout;
  /** For side-by-side layouts: photo on the inline-start side (left; right in Arabic). */
  photoFirst?: boolean;
  photos: ImageName[];
}

export const serviceMedia: Record<ServiceId, ServiceMedia> = {
  jets: { slug: 'private-jets', layout: 'single', photoFirst: true, photos: ['private-jet'] },
  helicopters: { slug: 'helicopters', layout: 'single', photoFirst: false, photos: ['helicopter'] },
  chauffeur: {
    slug: 'private-chauffeurs',
    layout: 'pair',
    photoFirst: true,
    photos: ['rolls-royce-night', 's-class-night'],
  },
  convoys: {
    slug: 'convoys',
    layout: 'trio',
    photoFirst: false,
    photos: ['convoy-g-class', 'convoy-maybach-yacht', 'convoy-chauffeurs'],
  },
  stays: { slug: 'hotels-villas', layout: 'full', photos: ['villa'] },
  yacht: { slug: 'yachts', layout: 'pair', photoFirst: true, photos: ['yacht-deck', 'yacht'] },
  desert: {
    slug: 'the-desert',
    layout: 'row',
    photos: ['desert-buggies-parked', 'desert-horses', 'desert-buggies-sunset'],
  },
  afterdark: { slug: 'after-dark', layout: 'single', photoFirst: false, photos: ['after-dark-interior'] },
};

export const serviceBySlug = Object.fromEntries(serviceIds.map((id) => [serviceMedia[id].slug, id])) as Record<
  string,
  ServiceId
>;
