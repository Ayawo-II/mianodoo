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
    <section className="relative overflow-hidden bg-gradient-to-r from-primary-900 via-primary-700 to-primary-500">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(26,205,1,0.22),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(0,62,89,0.55),transparent_60%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl">{title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-primary-50">{description}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <ButtonLink href="/contact" size="lg" variant="secondary">
              Nous contacter <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={whatsappLink('Bonjour MIANODOO CONSULTING, je souhaite échanger sur un besoin.')} external size="lg" className="bg-accent-500 text-accent-900 hover:bg-accent-400">
              <MessageCircle className="h-5 w-5" aria-hidden="true" /> WhatsApp
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
