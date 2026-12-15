import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getServiceBySlug } from '@/data/services';
import { ServiceDetail } from '@/components/sections/ServiceDetail';

const service = getServiceBySlug('ressources-humaines');

export const metadata: Metadata = {
  title: service ? `${service.title} — MIANODOO CONSULTING` : 'Ressources Humaines',
  description: service?.shortDescription,
};

export default function Page() {
  if (!service) notFound();
  return <ServiceDetail service={service} />;
}
