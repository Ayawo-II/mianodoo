import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { services } from '@/data/services';
import { advantages, approachSteps, stats } from '@/data/company';
import { siteConfig } from '@/data/siteConfig';
import { ButtonLink } from '@/components/ui/Button';
import { ServiceCard } from '@/components/ui/ServiceCard';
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
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-900 via-primary-700 to-primary-500">
        <Image
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-20 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-950/88 via-primary-800/80 to-primary-500/55" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-28">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-1.5 text-xs font-bold tracking-[0.18em] text-primary-50 uppercase ring-1 ring-white/30">
              <span className="h-2 w-2 rounded-full bg-accent-400" aria-hidden="true" />
              MIANODOO CONSULTING SARL — Togo
            </p>
            <h1 className="mt-6 text-4xl leading-[1.08] font-extrabold tracking-tight text-balance text-white sm:text-5xl lg:text-6xl">
              Votre partenaire en{' '}
              <span className="text-accent-300 underline decoration-accent-500 decoration-4 underline-offset-8">
                excellence gestionnaire
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-50">
              Expertise comptable &amp; fiscale, ressources humaines, gestion de projets, marchés
              publics et solutions technologiques : des solutions sur mesure pour optimiser votre
              gestion financière, humaine et organisationnelle.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/contact" size="lg" variant="secondary">
                Demander un devis <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/services" size="lg" className="bg-transparent text-white ring-1 ring-white/70 hover:bg-white/15">
                Découvrir nos services
              </ButtonLink>
              <ButtonLink
                href={whatsappLink('Bonjour MIANODOO CONSULTING, je souhaite échanger sur un besoin.')}
                external
                size="lg"
                className="bg-accent-500 text-accent-900 hover:bg-accent-400"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" /> WhatsApp
              </ButtonLink>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-primary-50">
              {['Conformité OHADA & fiscale', 'Équipe pluridisciplinaire', 'Proximité au Togo'].map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-accent-400" aria-hidden="true" /> {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="hidden gap-4 sm:grid-cols-2 lg:grid">
              {services.slice(0, 4).map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="group rounded-2xl bg-white/12 p-5 ring-1 ring-white/25 backdrop-blur transition hover:bg-white/22 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-primary-600 transition group-hover:bg-accent-500 group-hover:text-accent-900">
                    <ServiceIcon name={s.icon} />
                  </span>
                  <span className="mt-4 block font-bold text-white">{s.title}</span>
                  <span className="mt-1 line-clamp-2 block text-sm text-primary-50">{s.shortDescription}</span>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-white">
                    En savoir plus <ArrowUpRight className="h-4 w-4 text-accent-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
            <div className="mt-4 rounded-2xl bg-white p-5 shadow-lg">
              <p className="text-xs font-bold tracking-wider text-primary-700 uppercase">Besoin urgent ?</p>
              <p className="mt-1 font-bold text-anthracite">Échangez directement avec notre équipe</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`} className="inline-flex items-center gap-2 rounded-full bg-primary-700 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-600">
                  <Phone className="h-4 w-4" aria-hidden="true" /> {siteConfig.phone}
                </a>
                <ButtonLink href="/contact" variant="outline" size="sm">
                  Écrire un message
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>

        <div className="relative border-t border-white/20 bg-primary-950/50">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center sm:text-left">
                <dt className="order-2 mt-1 block text-sm text-primary-100">{stat.label}</dt>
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
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80"
                alt="Pilotage financier et gestion d’entreprise chez MIANODOO CONSULTING"
                width={1200}
                height={900}
                className="aspect-[4/3] w-full rounded-3xl object-cover shadow-xl"
              />
              <div className="absolute -bottom-6 left-6 rounded-2xl border-l-4 border-accent-500 bg-primary-800 px-6 py-4 text-white shadow-xl sm:left-10">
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
                <li key={item} className="flex items-start gap-3 text-anthracite">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-600" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/a-propos" size="lg">
                Découvrir le cabinet <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section className="bg-surface">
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
                className="group flex h-full min-h-[280px] flex-col items-start justify-between rounded-2xl bg-gradient-to-br from-primary-900 via-primary-700 to-primary-500 p-7 text-white shadow-sm transition hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
              >
                <div>
                  <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-accent-300 uppercase">
                    <span className="h-2 w-2 rounded-full bg-accent-400" aria-hidden="true" />
                    Un besoin spécifique ?
                  </p>
                  <h3 className="mt-3 text-2xl font-bold text-balance">Votre enjeu ne rentre dans aucune case ?</h3>
                  <p className="mt-3 text-sm leading-relaxed text-primary-50">
                    Décrivez-nous votre situation : nous cadrons une réponse sur mesure, éventuellement
                    en combinant plusieurs de nos pôles.
                  </p>
                </div>
                <span className="mt-8 inline-flex items-center gap-2 font-semibold text-white">
                  Discuter avec un expert
                  <ArrowRight className="h-5 w-5 text-accent-300 transition-transform group-hover:translate-x-1" aria-hidden="true" />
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
                <article className="h-full rounded-2xl bg-surface p-7 ring-1 ring-surface-border transition hover:-translate-y-1 hover:bg-primary-50 hover:ring-primary-500/50">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-500 text-white shadow-sm">
                    <ServiceIcon name={adv.icon} />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-anthracite">{adv.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-anthracite-muted">{adv.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ APPROCHE ============ */}
      <section className="border-b border-white/20 bg-gradient-to-br from-primary-900 via-primary-700 to-primary-500">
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
                <li className="h-full rounded-2xl bg-white/10 p-7 ring-1 ring-white/20 backdrop-blur transition hover:bg-white/15">
                  <span className="text-4xl font-extrabold text-accent-300">{step.number}</span>
                  <h3 className="mt-4 text-lg font-bold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-primary-50">{step.description}</p>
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

      <CtaBanner />
    </>
  );
}
