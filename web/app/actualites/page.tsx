import type { Metadata } from 'next';
import { actualites, categories } from '@/data/actualites';
import { PageHero } from '@/components/ui/PageHero';
import { CtaBanner } from '@/components/ui/CtaBanner';
import { ActualitesExplorer } from '@/components/sections/ActualitesExplorer';

export const metadata: Metadata = {
  title: 'Actualités',
  description:
    'Articles pratiques de MIANODOO CONSULTING SARL : fiscalité togolaise, paie et RH, marchés publics, gestion de projets et digitalisation. Contenus de démonstration.',
};

export default function ActualitesPage() {
  const sorted = [...actualites].sort((a, b) => +new Date(b.date) - +new Date(a.date));

  return (
    <>
      <PageHero
        eyebrow="Actualités & conseils"
        title="Nos analyses pour mieux gérer votre organisation"
        description="Fiscalité, comptabilité OHADA, paie, marchés publics, pilotage de projets et transformation numérique : des articles courts et actionnables, rédigés par nos pôles."
        breadcrumb={[{ label: 'Accueil', href: '/' }, { label: 'Actualités' }]}
      />
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <ActualitesExplorer items={sorted} categories={categories} />
        </div>
      </section>
      <CtaBanner
        title="Un sujet vous concerne directement ?"
        description="Nos articles sont un début. Pour une réponse adaptée à votre situation, échangez avec le pôle concerné."
      />
    </>
  );
}
