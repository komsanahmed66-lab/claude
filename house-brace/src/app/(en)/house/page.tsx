import { HousePage, houseMetadata } from '@/components/Pages';

export const metadata = houseMetadata('en');

export default function Page() {
  return <HousePage locale="en" />;
}
