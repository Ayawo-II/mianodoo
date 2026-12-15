import type { Metadata } from 'next';
import { Quote } from 'lucide-react';
import { realisations, secteurs } from '@/data/realisations';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CtaBanner } from '@/components/ui/CtaBanner';
import { Reveal } from '@/components/ui/Reveal';
import { RealisationsExplorer } from '@/components/sections/RealisationsExplorer';

export const metadata: Metadata = {
  title: 'Réalisations',
  description:
    'Découvrez des missions types de MIANODOO CONSULTING SARL : audit comptable, externalisation de paie, PMO, marchés publics, ERP/CRM et recrutement. Données de démonstration, clients anonymisés.',
};

export default function RealisationsPage() {
  const testimonials = realisations.filter((r) => r.testimonial);

  return (
    <>
      <PageHero
        eyebrow="Réalisations"
        title="Des missions concrètes, des résultats mesurables"
        description="Audit comptable, paie externalisée, pilotage de programmes, passation de marchés, ERP/CRM, recrutement : un aperçu de ce que nous faisons au quotidien pour nos clients."
        breadcrumb={[{ label: 'Accueil', href: '/' }, { label: 'Réalisations' }]}
      />

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <RealisationsExplorer items={realisations} secteurs={secteurs} />
        </div>
      </section>

      {testimonials.length > 0 ? (
        <section className="bg-slate-50">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeading
                eyebrow="Ce qu’en disent nos clients"
                title="Témoignages"
                description="Témoignages de démonstration — à remplacer par des citations réelles signées, avec le nom et l’accord du client."
              />
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {testimonials.map((r, i) => (
                <Reveal key={r.id} delay={i * 0.08}>
                  <figure className="h-full rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
                    <Quote className="h-8 w-8 text-primary-600" aria-hidden="true" />
                    <blockquote className="mt-4 text-lg leading-relaxed text-slate-800">
                      « {r.testimonial!.text} »
                    </blockquote>
                    <figcaption className="mt-5">
                      <p className="font-bold text-slate-900">{r.testimonial!.author}</p>
                      <p className="text-sm text-slate-500">{r.testimonial!.role}</p>
                      <p className="mt-1 text-xs font-medium text-slate-400">{r.title} — {r.year}</p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBanner
        title="Votre organisation, prochaine réalisation ?"
        description="Racontez-nous votre enjeu : nous vous répondons avec un premier avis et une proposition adaptée à votre contexte."
      />
    </>
  );
}
