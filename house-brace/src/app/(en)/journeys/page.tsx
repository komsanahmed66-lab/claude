import { JourneysPage, journeysMetadata } from '@/components/Pages';

export const metadata = journeysMetadata('en');

export default function Page() {
  return <JourneysPage locale="en" />;
}
