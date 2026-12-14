import { JourneysPage, journeysMetadata } from '@/components/Pages';

export const metadata = journeysMetadata('fr');

export default function Page() {
  return <JourneysPage locale="fr" />;
}
