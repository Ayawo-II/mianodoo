import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getServiceBySlug } from '@/data/services';
import { ServiceDetail } from '@/components/sections/ServiceDetail';

const service = getServiceBySlug('comptabilite-fiscale');

export const metadata: Metadata = {
  title: service ? `${service.title} — MIANODOO CONSULTING` : 'Expertise Comptable & Fiscale',
  description: service?.shortDescription,
};

export default function Page() {
  if (!service) notFound();
  return <ServiceDetail service={service} />;
}
