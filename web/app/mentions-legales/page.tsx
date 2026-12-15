import type { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { siteConfig } from '@/data/siteConfig';

export const metadata: Metadata = { title: 'Mentions légales' };

export default function MentionsLegalesPage() {
  return (
    <>
      <PageHero
        eyebrow="Informations légales"
        title="Mentions légales"
        breadcrumb={[{ label: 'Accueil', href: '/' }, { label: 'Mentions légales' }]}
      />
      <section className="bg-white">
        <div className="mx-auto max-w-3xl space-y-8 px-4 py-16 sm:px-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Éditeur du site</h2>
            <p className="mt-2 leading-relaxed text-slate-700">
              {siteConfig.name}<br />
              {siteConfig.address}<br />
              Tél. : {siteConfig.phone} · E-mail : {siteConfig.email}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              Page de démonstration : les mentions définitives (immatriculation, directeur de la
              publication, hébergeur) seront complétées avant mise en production.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Propriété intellectuelle</h2>
            <p className="mt-2 leading-relaxed text-slate-700">
              Les contenus de ce site (textes, structure, identité visuelle) sont la propriété de{' '}
              {siteConfig.name}, sauf mention contraire. Toute reproduction sans autorisation est
              interdite. Les photographies d’illustration proviennent de la banque d’images Unsplash.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Responsabilité</h2>
            <p className="mt-2 leading-relaxed text-slate-700">
              Les informations publiées le sont à titre indicatif. Elles ne constituent pas un
              conseil comptable, fiscal ou juridique personnalisé. Pour toute situation concrète,
              rapprochez-vous d’un professionnel qualifié ou contactez notre cabinet.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
