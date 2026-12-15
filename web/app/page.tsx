import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { services } from '@/data/services';
import { advantages, approachSteps, stats } from '@/data/company';
import { getFeaturedRealisations } from '@/data/realisations';
import { getLatestActualites } from '@/data/actualites';
import { siteConfig } from '@/data/siteConfig';
import { ButtonLink } from '@/components/ui/Button';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { ActualiteCard } from '@/components/ui/ActualiteCard';
import { RealisationCard } from '@/components/ui/RealisationCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { CtaBanner } from '@/components/ui/CtaBanner';
import { Reveal } from '@/components/ui/Reveal';
import { whatsappLink } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Accueil',
  description: siteConfig.description,
};

export default function HomePage() {
  const featuredRealisations = getFeaturedRealisations(3);
  const latestActualites = getLatestActualites(3);

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-primary-900">
        <Image
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-950/95 via-primary-900/90 to-primary-800/70" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-28">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold tracking-[0.18em] text-primary-100 uppercase ring-1 ring-white/25">
              MIANODOO CONSULTING SARL — Togo
            </p>
            <h1 className="mt-6 text-4xl leading-[1.08] font-extrabold tracking-tight text-balance text-white sm:text-5xl lg:text-6xl">
              Votre partenaire en{' '}
              <span className="text-primary-300">excellence gestionnaire</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-100">
              Expertise comptable &amp; fiscale, ressources humaines, gestion de projets, marchés
              publics et solutions technologiques : des solutions sur mesure pour optimiser votre
              gestion financière, humaine et organisationnelle.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/contact" size="lg" variant="secondary">
                Demander un devis <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/services" size="lg" className="bg-transparent text-white ring-1 ring-white/60 hover:bg-white/10">
                Découvrir nos services
              </ButtonLink>
              <ButtonLink
                href={whatsappLink('Bonjour MIANODOO CONSULTING, je souhaite échanger sur un besoin.')}
                external
                size="lg"
                className="bg-emerald-600 text-white hover:bg-emerald-700"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" /> WhatsApp
              </ButtonLink>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-primary-100">
              {['Conformité OHADA & fiscale', 'Équipe pluridisciplinaire', 'Proximité au Togo'].map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" /> {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="grid gap-4 sm:grid-cols-2">
              {services.slice(0, 4).map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="group rounded-2xl bg-white/10 p-5 ring-1 ring-white/20 backdrop-blur transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-primary-800 transition group-hover:bg-primary-600 group-hover:text-white">
                    <ServiceIcon name={s.icon} />
                  </span>
                  <span className="mt-4 block font-bold text-white">{s.title}</span>
                  <span className="mt-1 line-clamp-2 block text-sm text-primary-100">{s.shortDescription}</span>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-white">
                    En savoir plus <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
            <div className="mt-4 rounded-2xl bg-white p-5 shadow-lg">
              <p className="text-xs font-bold tracking-wider text-primary-600 uppercase">Besoin urgent ?</p>
              <p className="mt-1 font-bold text-slate-900">Échangez directement avec notre équipe</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`} className="inline-flex items-center gap-2 rounded-full bg-primary-700 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-800">
                  <Phone className="h-4 w-4" aria-hidden="true" /> {siteConfig.phone}
                </a>
                <ButtonLink href="/contact" variant="outline" size="sm">
                  Écrire un message
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>

        <div className="relative border-t border-white/15 bg-primary-950/60">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center sm:text-left">
                <dt className="order-2 mt-1 block text-sm text-primary-200">{stat.label}</dt>
                <dd className="text-3xl font-extrabold text-white">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ============ À PROPOS (aperçu) ============ */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
                alt="Équipe MIANODOO CONSULTING en réunion de travail"
                width={1200}
                height={900}
                className="aspect-[4/3] w-full rounded-3xl object-cover shadow-xl"
              />
              <div className="absolute -bottom-6 left-6 rounded-2xl bg-primary-700 px-6 py-4 text-white shadow-xl sm:left-10">
                <p className="text-2xl font-extrabold">Depuis 2025</p>
                <p className="text-sm text-primary-100">Un cabinet togolais, une exigence internationale</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <SectionHeading
              align="left"
              eyebrow="À propos"
              title="Votre partenaire de confiance pour la gestion d’entreprise"
              description="Fondée en 2025, MIANODOO CONSULTING SARL s’impose comme un acteur du conseil en gestion d’entreprise au Togo et dans la sous-région. Notre équipe d’experts pluridisciplinaires met son savoir-faire à votre disposition dans tous les aspects de la gestion de votre organisation."
            />
            <ul className="mt-8 space-y-3.5">
              {[
                'Une vision intégrée : finance, humain, projets et technologie',
                'Une connaissance fine du contexte togolais et OHADA/UEMOA',
                'Des livrables clairs, des engagements tenus, un suivi réel',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-700" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/a-propos" size="lg">
                Découvrir le cabinet <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/realisations" size="lg" variant="outline">
                Voir nos réalisations
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Nos services"
              title="Des solutions professionnelles adaptées à vos besoins"
              description="Cinq pôles d’expertise complémentaires pour sécuriser votre conformité, développer vos équipes et digitaliser vos processus."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.slug} delay={(i % 3) * 0.08}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
            <Reveal delay={0.1}>
              <Link
                href="/contact?service=autre"
                className="group flex h-full min-h-[280px] flex-col items-start justify-between rounded-2xl bg-primary-900 p-7 text-white shadow-sm transition hover:bg-primary-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600"
              >
                <div>
                  <p className="text-xs font-bold tracking-[0.2em] text-primary-300 uppercase">Un besoin spécifique ?</p>
                  <h3 className="mt-3 text-2xl font-bold text-balance">Votre enjeu ne rentre dans aucune case ?</h3>
                  <p className="mt-3 text-sm leading-relaxed text-primary-100">
                    Décrivez-nous votre situation : nous cadrons une réponse sur mesure, éventuellement
                    en combinant plusieurs de nos pôles.
                  </p>
                </div>
                <span className="mt-8 inline-flex items-center gap-2 font-semibold">
                  Discuter avec un expert
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ AVANTAGES ============ */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Pourquoi MIANODOO"
              title="Nos avantages"
              description="Ce qui fait la différence d’un cabinet pluridisciplinaire ancré au Togo."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {advantages.map((adv, i) => (
              <Reveal key={adv.id} delay={(i % 3) * 0.08}>
                <article className="h-full rounded-2xl bg-slate-50 p-7 ring-1 ring-slate-200 transition hover:-translate-y-1 hover:bg-primary-50 hover:ring-primary-200">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-700 text-white">
                    <ServiceIcon name={adv.icon} />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">{adv.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{adv.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ APPROCHE ============ */}
      <section className="bg-primary-900">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              tone="light"
              eyebrow="Notre approche"
              title="Une méthode claire, du premier échange au suivi"
              description="Quatre étapes, un interlocuteur identifié, des livrables datés : vous savez toujours où en est votre dossier."
            />
          </Reveal>
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {approachSteps.map((step, i) => (
              <Reveal key={step.id} delay={i * 0.08}>
                <li className="h-full rounded-2xl bg-white/8 p-7 ring-1 ring-white/15 backdrop-blur transition hover:bg-white/12">
                  <span className="text-4xl font-extrabold text-primary-400">{step.number}</span>
                  <h3 className="mt-4 text-lg font-bold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-primary-100">{step.description}</p>
                </li>
              </Reveal>
            ))}
          </ol>
          <div className="mt-10 text-center">
            <ButtonLink href="/contact" size="lg" variant="secondary">
              Démarrer la première étape <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* ============ RÉALISATIONS (aperçu) ============ */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Réalisations"
              title="Quelques missions récentes"
              description="Des interventions concrètes en comptabilité, paie, pilotage de projets, marchés publics et digitalisation. Clients anonymisés à ce stade — démonstration."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredRealisations.map((r, i) => (
              <Reveal key={r.id} delay={i * 0.08}>
                <RealisationCard realisation={r} />
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <ButtonLink href="/realisations" size="lg" variant="outline">
              Toutes nos réalisations <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* ============ ACTUALITÉS (aperçu) ============ */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Actualités"
              title="Nos dernières publications"
              description="Fiscalité, paie, marchés publics, digitalisation : des articles pratiques rédigés par nos pôles d’expertise."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {latestActualites.map((a, i) => (
              <Reveal key={a.slug} delay={i * 0.08}>
                <ActualiteCard actualite={a} />
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <ButtonLink href="/actualites" size="lg" variant="outline">
              Toutes les actualités <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
