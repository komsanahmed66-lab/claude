import { HousePage, houseMetadata } from '@/components/Pages';

export const metadata = houseMetadata('fr');

export default function Page() {
  return <HousePage locale="fr" />;
}
