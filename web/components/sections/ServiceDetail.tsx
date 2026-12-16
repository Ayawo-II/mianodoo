import Image from 'next/image';
import { ArrowRight, BadgeCheck, CheckCircle2 } from 'lucide-react';
import type { Service } from '@/types';
import { services } from '@/data/services';
import { PageHero } from '@/components/ui/PageHero';
import { ButtonLink } from '@/components/ui/Button';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { CtaBanner } from '@/components/ui/CtaBanner';
import { Reveal } from '@/components/ui/Reveal';

function renderFullDescription(text: string) {
  const blocks = text.split('\n\n');
  return blocks.map((block, i) => {
    const lines = block.split('\n').filter(Boolean);
    const isList = lines.every((l) => l.startsWith('•'));
    if (isList) {
      return (
        <ul key={i} className="space-y-3">
          {lines.map((line, j) => {
            const clean = line.replace(/^•\s*/, '');
            const [head, ...rest] = clean.split(' : ');
            return (
              <li key={j} className="flex gap-3 rounded-xl bg-surface px-4 py-3 ring-1 ring-surface-border">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-600" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-anthracite">
                  {rest.length > 0 ? (
                    <>
                      <strong className="font-semibold text-anthracite">{head}</strong> : {rest.join(' : ')}
                    </>
                  ) : (
                    clean
                  )}
                </p>
              </li>
            );
          })}
        </ul>
      );
    }
    return (
      <p key={i} className="text-base leading-relaxed text-anthracite">
        {block.replace(/\*\*(.+?)\*\*/g, '$1')}
      </p>
    );
  });
}

export function ServiceDetail({ service }: { service: Service }) {
  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={service.title}
        title={service.title}
        description={service.shortDescription}
        breadcrumb={[
          { label: 'Accueil', href: '/' },
          { label: 'Services', href: '/services' },
          { label: service.title },
        ]}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={service.ctaHref} size="lg" variant="secondary">
            {service.ctaText} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href="/realisations" size="lg" className="bg-transparent text-white ring-1 ring-white/60 hover:bg-white/10">
            Voir des réalisations
          </ButtonLink>
        </div>
      </PageHero>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl shadow-lg">
                <Image
                  src={service.image}
                  alt={service.title}
                  width={1200}
                  height={900}
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-500 text-white">
                    <ServiceIcon name={service.icon} className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-bold text-anthracite">Pôle {service.title}</span>
                </div>
              </div>
              <div className="mt-6 rounded-2xl bg-gradient-to-br from-primary-800 to-primary-600 p-6 text-white">
                <h2 className="text-lg font-bold">Un besoin sur ce périmètre ?</h2>
                <p className="mt-2 text-sm leading-relaxed text-primary-50">
                  Décrivez votre contexte en 2 minutes. Nous revenons vers vous sous 1 jour ouvré
                  avec un premier avis et une proposition adaptée.
                </p>
                <ButtonLink href={service.ctaHref} variant="secondary" className="mt-4">
                  {service.ctaText} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              <Reveal>
                <div className="space-y-5">{renderFullDescription(service.fullDescription)}</div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <Reveal>
              <SectionHeading eyebrow="Ce que nous faisons" title="Nos prestations concrètes" align="left" />
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {service.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 rounded-xl bg-white px-4 py-3 text-sm font-medium text-anthracite shadow-sm ring-1 ring-surface-border">
                    <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1}>
              <SectionHeading eyebrow="Pourquoi nous" title="Les bénéfices pour vous" align="left" />
              <ul className="mt-8 space-y-3">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3 rounded-xl bg-white px-4 py-3.5 text-sm leading-relaxed text-anthracite shadow-sm ring-1 ring-surface-border">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-600" aria-hidden="true" />
                    {b}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.05}>
            <ol className="mt-14 grid gap-4 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-surface-border sm:grid-cols-4 sm:p-8">
              {[
                ['1', 'Échange & cadrage', 'Comprendre votre contexte et vos enjeux en toute confidentialité.'],
                ['2', 'Proposition claire', 'Périmètre, livrables, délais et honoraires définis à l’avance.'],
                ['3', 'Réalisation', 'Intervention du pôle dédié, avec points d’avancement réguliers.'],
                ['4', 'Suivi & transfert', 'Revue des livrables et recommandations pour la suite.'],
              ].map(([num, title, desc]) => (
                <li key={num}>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-500 text-sm font-bold text-white">{num}</span>
                  <h3 className="mt-3 font-bold text-anthracite">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-anthracite-muted">{desc}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Aller plus loin"
            title="Découvrez nos autres expertises"
            description="Des pôles qui se complètent pour couvrir l’ensemble de la gestion de votre organisation."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title={`Parlons de ${service.title.toLowerCase()}`}
        description="Un premier échange sans engagement pour cadrer votre besoin et vous proposer une réponse adaptée."
      />
    </>
  );
}
