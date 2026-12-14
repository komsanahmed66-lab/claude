import { ServicesPage, servicesMetadata } from '@/components/Pages';

export const metadata = servicesMetadata('ar');

export default function Page() {
  return <ServicesPage locale="ar" />;
}
