import { ArrowRight, MessageCircle } from 'lucide-react';
import { ButtonLink } from './Button';
import { whatsappLink } from '@/lib/utils';

export function CtaBanner({
  title = 'Prêt à transformer votre entreprise ?',
  description = 'Parlons de votre besoin : comptabilité, fiscalité, RH, projet, marchés publics ou digitalisation. Première prise de contact sans engagement.',
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-primary-900">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(59,130,246,0.35),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(30,64,175,0.5),transparent_60%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl">{title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-primary-100">{description}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <ButtonLink href="/contact" size="lg" variant="secondary">
              Nous contacter <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={whatsappLink('Bonjour MIANODOO CONSULTING, je souhaite échanger sur un besoin.')} external size="lg" className="bg-emerald-600 text-white hover:bg-emerald-700">
              <MessageCircle className="h-5 w-5" aria-hidden="true" /> WhatsApp
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
