import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getServiceBySlug } from '@/data/services';
import { ServiceDetail } from '@/components/sections/ServiceDetail';

const service = getServiceBySlug('gestion-projets');

export const metadata: Metadata = {
  title: service ? `${service.title} — MIANODOO CONSULTING` : 'Gestion de Projets',
  description: service?.shortDescription,
};

export default function Page() {
  if (!service) notFound();
  return <ServiceDetail service={service} />;
}
