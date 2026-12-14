import { ServicesPage, servicesMetadata } from '@/components/Pages';

export const metadata = servicesMetadata('fr');

export default function Page() {
  return <ServicesPage locale="fr" />;
}
