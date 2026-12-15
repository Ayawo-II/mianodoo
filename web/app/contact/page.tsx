import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ContactForm } from '@/components/forms/ContactForm';
import { whatsappLink } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contactez MIANODOO CONSULTING SARL à Djagblé, Togo : +228 79 57 11 11, contact@mianodoo.com. Comptabilité, fiscalité, RH, projets, marchés publics, solutions technologiques.',
};

const contactCards = [
  {
    icon: MapPin,
    title: 'Adresse',
    lines: ['Rue des Jeunes, Quartier Klémé,', 'Djagblé, Zio 1 — TOGO'],
    href: undefined as string | undefined,
    hrefLabel: undefined as string | undefined,
  },
  {
    icon: Phone,
    title: 'Téléphone',
    lines: ['+228 79 57 11 11', '+228 90 83 40 40'],
    href: 'tel:+22879571111',
    hrefLabel: 'Appeler maintenant',
  },
  {
    icon: Mail,
    title: 'E-mail',
    lines: ['contact@mianodoo.com'],
    href: 'mailto:contact@mianodoo.com',
    hrefLabel: 'Écrire un e-mail',
  },
  {
    icon: Clock,
    title: 'Horaires (indicatifs)',
    lines: ['Lun. – Ven. : 8h00 – 17h30', 'Sam. : sur rendez-vous'],
    href: undefined,
    hrefLabel: undefined,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Prêt à transformer votre entreprise ? Parlons-en !"
        description="Décrivez votre besoin en quelques lignes : un premier avis et une proposition adaptée vous seront transmis sous 1 jour ouvré. Pour l’urgence, privilégiez le téléphone ou WhatsApp."
        breadcrumb={[{ label: 'Accueil', href: '/' }, { label: 'Contact' }]}
      />

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {contactCards.map((card) => (
              <article key={card.title} className="rounded-2xl bg-slate-50 p-6 ring-1 ring-slate-200">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-700 text-white">
                  <card.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-bold text-slate-900">{card.title}</h2>
                {card.lines.map((line) => (
                  <p key={line} className="mt-1 text-sm text-slate-600">
                    {line}
                  </p>
                ))}
                {card.href ? (
                  <a href={card.href} className="mt-3 inline-block text-sm font-semibold text-primary-700 hover:underline">
                    {card.hrefLabel}
                  </a>
                ) : null}
              </article>
            ))}
          </div>

          <a
            href={whatsappLink('Bonjour MIANODOO CONSULTING, je souhaite échanger sur un besoin.')}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl bg-emerald-600 px-7 py-6 text-white transition hover:bg-emerald-700 sm:flex-row"
          >
            <span className="inline-flex items-center gap-3 text-center sm:text-left">
              <MessageCircle className="h-8 w-8 shrink-0" aria-hidden="true" />
              <span>
                <span className="block text-lg font-bold">Réponse rapide sur WhatsApp</span>
                <span className="block text-sm text-emerald-100">+228 79 57 11 11 — idéal pour un premier échange</span>
              </span>
            </span>
            <span className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-emerald-700">
              Démarrer la conversation
            </span>
          </a>

          <div className="mt-16 grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading
                align="left"
                eyebrow="Formulaire de contact"
                title="Écrivez-nous"
                description="Comptabilité, fiscalité, RH, projets, marchés publics, technologie… ou tout autre enjeu de gestion : précisez le service concerné pour un traitement plus rapide."
              />
              <ul className="mt-8 space-y-4 text-sm leading-relaxed text-slate-600">
                <li className="rounded-xl bg-slate-50 px-5 py-4 ring-1 ring-slate-200">
                  <strong className="text-slate-900">Réponse sous 1 jour ouvré</strong> pour toute
                  demande complète (contexte + besoin + délais).
                </li>
                <li className="rounded-xl bg-slate-50 px-5 py-4 ring-1 ring-slate-200">
                  <strong className="text-slate-900">Confidentialité :</strong> vos informations ne
                  servent qu’à traiter votre demande.
                </li>
                <li className="rounded-xl bg-slate-50 px-5 py-4 ring-1 ring-slate-200">
                  <strong className="text-slate-900">Démonstration :</strong> à cette étape, le
                  formulaire n’est pas encore connecté à une messagerie — aucun message n’est
                  réellement transmis.
                </li>
              </ul>
            </div>
            <div className="lg:col-span-8">
              <Suspense
                fallback={
                  <div className="rounded-2xl bg-slate-50 p-10 text-center text-slate-500 ring-1 ring-slate-200">
                    Chargement du formulaire…
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
