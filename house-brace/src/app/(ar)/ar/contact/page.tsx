import { ContactPage, contactMetadata } from '@/components/Pages';

export const metadata = contactMetadata('ar');

export default function Page() {
  return <ContactPage locale="ar" />;
}
