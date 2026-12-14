import { HomePage, homeMetadata } from '@/components/Pages';

export const metadata = homeMetadata('ar');

export default function Page() {
  return <HomePage locale="ar" />;
}
