import type { ImageName } from '@/components/Photo';
import type { ServiceId } from './types';

/**
 * Which photos each section uses. Files live in assets/photos; to change a
 * photo, replace the file with one of the same name (any size or ratio).
 */
export const aboutPhoto: ImageName = 'arrival-maybach-jet';

export type ServiceLayout =
  | 'single' // one photo beside the text
  | 'pair' // two photos beside the text
  | 'trio' // one large, two small beside the text
  | 'full' // full-width photo, title over a dark scrim
  | 'row'; // three photos in a row under the text (stacked on mobile)

export interface ServiceMedia {
  /** URL fragment, e.g. /#private-jets */
  anchor: string;
  layout: ServiceLayout;
  /** For side-by-side layouts: photo on the inline-start side (left; right in Arabic). */
  photoFirst?: boolean;
  photos: ImageName[];
}

export const serviceMedia: Record<ServiceId, ServiceMedia> = {
  jets: { anchor: 'private-jets', layout: 'single', photoFirst: true, photos: ['private-jet'] },
  helicopters: { anchor: 'helicopters', layout: 'single', photoFirst: false, photos: ['helicopter'] },
  chauffeur: {
    anchor: 'private-chauffeurs',
    layout: 'pair',
    photoFirst: true,
    photos: ['rolls-royce-night', 's-class-night'],
  },
  convoys: {
    anchor: 'convoys',
    layout: 'trio',
    photoFirst: false,
    photos: ['convoy-g-class', 'convoy-maybach-yacht', 'convoy-chauffeurs'],
  },
  stays: { anchor: 'hotels-villas', layout: 'full', photos: ['villa'] },
  yacht: { anchor: 'yachts', layout: 'pair', photoFirst: true, photos: ['yacht', 'yacht-deck'] },
  desert: {
    anchor: 'the-desert',
    layout: 'row',
    photos: ['desert-buggies-parked', 'desert-horses', 'desert-buggies-sunset'],
  },
  afterdark: { anchor: 'after-dark', layout: 'single', photoFirst: false, photos: ['after-dark-interior'] },
};
