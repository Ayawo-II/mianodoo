import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { services } from '@/data/services';
import { PageHero } from '@/components/ui/PageHero';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ButtonLink } from '@/components/ui/Button';
import { CtaBanner } from '@/components/ui/CtaBanner';
import { Reveal } from '@/components/ui/Reveal';

export const metadata: Metadata = {
  title: 'Nos services',
  description:
    'Expertise comptable & fiscale, ressources humaines, gestion de projets, marchés publics et solutions technologiques : découvrez les 5 pôles d’expertise de MIANODOO CONSULTING SARL.',
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Nos services"
        title="Des solutions professionnelles adaptées à vos besoins"
        description="Cinq pôles d’expertise complémentaires pour sécuriser votre conformité, développer vos équipes, piloter vos projets et digitaliser votre organisation."
        breadcrumb={[{ label: 'Accueil', href: '/' }, { label: 'Services' }]}
      >
        <nav aria-label="Accès rapide aux services" className="mt-8 flex flex-wrap gap-2">
          {services.map((s) => (
            <a
              key={s.slug}
              href={`#${s.slug}`}
              className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/30 backdrop-blur transition hover:bg-white hover:text-primary-800"
            >
              {s.title}
            </a>
          ))}
        </nav>
      </PageHero>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Vue d’ensemble"
              title="Choisissez votre pôle d’expertise"
              description="Chaque service dispose de sa page détaillée : prestations concrètes, bénéfices, méthodologie et première étape de collaboration."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.slug} delay={(i % 3) * 0.08}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Détail alterné par pôle */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl space-y-16 px-4 py-20 sm:px-6 lg:px-8">
          {services.map((service, index) => (
            <Reveal key={service.slug}>
              <article
                id={service.slug}
                className={`grid scroll-mt-36 items-center gap-10 lg:grid-cols-2 ${index % 2 === 1 ? '' : ''}`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <p className="text-xs font-bold tracking-[0.22em] text-primary-600 uppercase">
                    Pôle {String(index + 1).padStart(2, '0')}
                  </p>
                  <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">{service.title}</h2>
                  <p className="mt-4 leading-relaxed text-slate-600">{service.shortDescription}</p>
                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {service.features.slice(0, 6).map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm font-medium text-slate-700">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-600" aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <ButtonLink href={`/services/${service.slug}`}>
                      Page détaillée <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </ButtonLink>
                    <ButtonLink href={service.ctaHref} variant="outline">
                      {service.ctaText}
                    </ButtonLink>
                  </div>
                </div>
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="aspect-[16/10] w-full rounded-3xl object-cover shadow-lg"
                  />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Et ensuite ?"
              title="Une mission type, en 4 temps"
              description="Quelle que soit la nature de votre besoin, notre méthode reste la même : claire, datée et transparente."
            />
          </Reveal>
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['01', 'Échange & cadrage', 'Nous comprenons votre contexte, vos contraintes et vos échéances.'],
              ['02', 'Proposition sur mesure', 'Périmètre, livrables, calendrier et honoraires formalisés sans surprise.'],
              ['03', 'Réalisation', 'Nos experts exécutent, avec des points d’avancement réguliers et documentés.'],
              ['04', 'Suivi & transfert', 'Revue des livrables, recommandations et montée en compétence de vos équipes.'],
            ].map(([num, title, desc], i) => (
              <Reveal key={num} delay={i * 0.08}>
                <li className="h-full rounded-2xl bg-slate-50 p-7 ring-1 ring-slate-200">
                  <span className="text-4xl font-extrabold text-primary-600">{num}</span>
                  <h3 className="mt-3 text-lg font-bold text-slate-900">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
