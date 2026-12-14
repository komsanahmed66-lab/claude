import { HomePage, homeMetadata } from '@/components/Pages';

export const metadata = homeMetadata('fr');

export default function Page() {
  return <HomePage locale="fr" />;
}
