import { HousePage, houseMetadata } from '@/components/Pages';

export const metadata = houseMetadata('ar');

export default function Page() {
  return <HousePage locale="ar" />;
}
