import type { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { siteConfig } from '@/data/siteConfig';

export const metadata: Metadata = { title: 'Politique de confidentialité' };

export default function PolitiqueConfidentialitePage() {
  return (
    <>
      <PageHero
        eyebrow="Informations légales"
        title="Politique de confidentialité"
        breadcrumb={[{ label: 'Accueil', href: '/' }, { label: 'Politique de confidentialité' }]}
      />
      <section className="bg-white">
        <div className="mx-auto max-w-3xl space-y-8 px-4 py-16 sm:px-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Données collectées</h2>
            <p className="mt-2 leading-relaxed text-slate-700">
              Via le formulaire de contact et la newsletter, nous collectons uniquement les
              informations nécessaires au traitement de votre demande : nom, coordonnées, service
              concerné et contenu de votre message.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Utilisation</h2>
            <p className="mt-2 leading-relaxed text-slate-700">
              Ces données servent exclusivement à traiter votre demande et, pour la newsletter, à
              vous adresser nos actualités (avec votre accord). Elles ne sont ni vendues ni cédées à
              des tiers.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Vos droits</h2>
            <p className="mt-2 leading-relaxed text-slate-700">
              Vous pouvez demander l’accès, la rectification ou la suppression de vos données à tout
              moment en écrivant à{' '}
              <a href={`mailto:${siteConfig.email}`} className="font-semibold text-primary-700 underline">
                {siteConfig.email}
              </a>
              .
            </p>
          </div>
          <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800 ring-1 ring-amber-200">
            Version de démonstration — texte définitif à faire valider avant mise en production.
          </p>
        </div>
      </section>
    </>
  );
}
