import { ServicesPage, servicesMetadata } from '@/components/Pages';

export const metadata = servicesMetadata('en');

export default function Page() {
  return <ServicesPage locale="en" />;
}
