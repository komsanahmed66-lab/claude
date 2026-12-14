import { ContactPage, contactMetadata } from '@/components/Pages';

export const metadata = contactMetadata('en');

export default function Page() {
  return <ContactPage locale="en" />;
}
