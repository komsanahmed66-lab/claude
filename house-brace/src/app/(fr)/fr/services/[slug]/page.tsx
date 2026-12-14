import { ServicePage, serviceMetadata } from '@/components/Pages';
import { serviceIds } from '@/content';
import { serviceBySlug, serviceMedia } from '@/content/media';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceIds.map((id) => ({ slug: serviceMedia[id].slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return serviceMetadata('fr', serviceBySlug[slug]);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <ServicePage locale="fr" id={serviceBySlug[slug]} />;
}
