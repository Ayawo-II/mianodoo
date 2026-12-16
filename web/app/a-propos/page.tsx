import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import { stats, team, timeline, valeurs } from '@/data/company';
import { services } from '@/data/services';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ButtonLink } from '@/components/ui/Button';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { CtaBanner } from '@/components/ui/CtaBanner';
import { Reveal } from '@/components/ui/Reveal';

export const metadata: Metadata = {
  title: 'À propos',
  description:
    'Découvrez MIANODOO CONSULTING SARL : cabinet togolais fondé en 2025, 5 pôles d’expertise — comptabilité, fiscalité, RH, projets, marchés publics et solutions technologiques.',
};

export default function AProposPage() {
  return (
    <>
      <PageHero
        eyebrow="À propos de MIANODOO CONSULTING SARL"
        title="Votre partenaire de confiance pour tous vos besoins en gestion d’entreprise"
        description="Fondée en 2025, MIANODOO CONSULTING SARL réunit des experts pluridisciplinaires pour accompagner les organisations du Togo et de la sous-région dans leurs enjeux financiers, humains, organisationnels et numériques."
        breadcrumb={[{ label: 'Accueil', href: '/' }, { label: 'À propos' }]}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/services" variant="secondary" size="lg">
            Découvrir nos expertises <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href="/contact" size="lg" className="bg-transparent text-white ring-1 ring-white/60 hover:bg-white/10">
            Nous rencontrer
          </ButtonLink>
        </div>
      </PageHero>

      {/* Présentation */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Qui sommes-nous"
              title="Un cabinet pluridisciplinaire, au plus près du terrain"
            />
            <div className="mt-6 space-y-4 leading-relaxed text-anthracite">
              <p>
                MIANODOO CONSULTING SARL est né d’un constat simple : les organisations togolaises
                ont besoin d’un interlocuteur capable de traiter ensemble les sujets comptables,
                fiscaux, sociaux, organisationnels et numériques — sans devoir jongler entre
                plusieurs cabinets.
              </p>
              <p>
                Notre équipe met à disposition son savoir-faire pour vous accompagner dans tous les
                aspects de la gestion de votre entreprise : de la tenue de votre comptabilité à la
                digitalisation de vos processus, en passant par la gestion de vos équipes et de vos
                projets.
              </p>
              <p>
                Basés à Djagblé (Zio 1), nous intervenons à Lomé, dans tout le Togo et, à distance
                ou en mission, dans la sous-région.
              </p>
            </div>
            <ul className="mt-7 space-y-3">
              {[
                '5 pôles d’expertise intégrés et complémentaires',
                'Une connaissance précise du cadre OHADA, fiscal et social togolais',
                'Une approche pédagogique : nous formons et autonomisons vos équipes',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-anthracite">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-600" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <Image
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80"
              alt="Outils de gestion et de pilotage chez MIANODOO CONSULTING"
              width={1200}
              height={900}
              className="aspect-[4/3] w-full rounded-3xl object-cover shadow-xl"
            />
          </Reveal>
        </div>
      </section>

      {/* Chiffres */}
      <section className="bg-gradient-to-r from-primary-900 via-primary-700 to-primary-500">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-4xl font-extrabold text-white">{s.value}</p>
              <p className="mt-2 text-sm text-primary-50">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Valeurs */}
      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Nos valeurs"
              title="Ce qui guide notre pratique au quotidien"
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {valeurs.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <article className="h-full rounded-2xl bg-white p-7 shadow-sm ring-1 ring-surface-border">
                  <h3 className="text-lg font-bold text-primary-700">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-anthracite-muted">{v.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Expertises */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Nos expertises"
              title="Cinq pôles, une seule exigence : la qualité"
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 0.08}>
                <ServiceCard service={s} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Travailler avec MIANODOO CONSULTING ?"
        description="Un premier échange suffit souvent pour identifier la bonne réponse à votre enjeu. Parlons-en."
      />
    </>
  );
}
