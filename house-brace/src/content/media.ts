import type { ImageName } from '@/components/Photo';
import { type ServiceId, serviceIds } from './types';

/**
 * Which photos each section uses. Files live in assets/photos; to change a
 * photo, replace the file with one of the same name (any size or ratio).
 */
export const aboutPhoto: ImageName = 'arrival-maybach-jet';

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
  yacht: { slug: 'yachts', layout: 'pair', photoFirst: true, photos: ['yacht', 'yacht-deck'] },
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
