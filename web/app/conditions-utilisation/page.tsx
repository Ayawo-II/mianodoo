import type { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { siteConfig } from '@/data/siteConfig';

export const metadata: Metadata = { title: 'Conditions d’utilisation' };

export default function ConditionsUtilisationPage() {
  return (
    <>
      <PageHero
        eyebrow="Informations légales"
        title="Conditions d’utilisation"
        breadcrumb={[{ label: 'Accueil', href: '/' }, { label: 'Conditions d’utilisation' }]}
      />
      <section className="bg-white">
        <div className="mx-auto max-w-3xl space-y-8 px-4 py-16 sm:px-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Objet</h2>
            <p className="mt-2 leading-relaxed text-slate-700">
              Ce site présente les activités de {siteConfig.name} et permet de le contacter. Son
              utilisation vaut acceptation des présentes conditions.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Contenus de démonstration</h2>
            <p className="mt-2 leading-relaxed text-slate-700">
              Certaines informations (réalisations, témoignages, articles) sont présentées à titre
              illustratif pendant la phase de refonte et sont clairement identifiées comme telles.
              Elles seront remplacées par des contenus validés avant publication définitive.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Liens externes</h2>
            <p className="mt-2 leading-relaxed text-slate-700">
              Le site peut contenir des liens vers des services tiers (WhatsApp, réseaux sociaux,
              banques d’images). Nous ne sommes pas responsables de leurs contenus ni de leurs
              pratiques.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
