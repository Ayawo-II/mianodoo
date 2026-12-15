import Link from 'next/link';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { footerLinks, siteConfig } from '@/data/siteConfig';
import { Logo } from '@/components/ui/Logo';
import { NewsletterForm } from '@/components/forms/NewsletterForm';
import { whatsappLink } from '@/lib/utils';
import { CopyrightYear } from './CopyrightYear';

export function Footer() {
  return (
    <footer className="bg-navy-950 text-primary-100">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-primary-200">
              {siteConfig.name} — Votre partenaire en excellence gestionnaire au Togo et dans la
              sous-région.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-300" aria-hidden="true" />
                <span>{siteConfig.address}</span>
              </li>
              <li>
                <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`} className="flex gap-2.5 hover:text-white">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary-300" aria-hidden="true" />
                  {siteConfig.phone} · +228 90 83 40 40
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="flex gap-2.5 hover:text-white">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary-300" aria-hidden="true" />
                  {siteConfig.email}
                </a>
              </li>
            </ul>
            <div className="mt-6 flex gap-3">
              <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (démonstration)" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-sm font-extrabold transition hover:bg-primary-600 hover:text-white">
                in
              </a>
              <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook (démonstration)" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-base font-extrabold transition hover:bg-primary-600 hover:text-white">
                f
              </a>
              <a href={siteConfig.social.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter / X (démonstration)" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-sm font-extrabold transition hover:bg-primary-600 hover:text-white">
                X
              </a>
              <a href={whatsappLink('Bonjour MIANODOO CONSULTING, je souhaite échanger sur un besoin.')} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600/80 transition hover:bg-emerald-600 hover:text-white">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav aria-label="Liens rapides" className="lg:col-span-2">
            <h3 className="text-sm font-bold tracking-wider text-white uppercase">Liens rapides</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {footerLinks.quick.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-primary-200 transition hover:text-white hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/a-propos#equipe" className="text-primary-200 transition hover:text-white hover:underline">
                  Équipe
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Nos services" className="lg:col-span-3">
            <h3 className="text-sm font-bold tracking-wider text-white uppercase">Nos services</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {footerLinks.services.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-primary-200 transition hover:text-white hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold tracking-wider text-white uppercase">Newsletter</h3>
            <p className="mt-5 text-sm leading-relaxed text-primary-200">
              Recevez nos actualités en comptabilité, fiscalité, RH et marchés publics.
            </p>
            <div className="mt-4">
              <NewsletterForm />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-primary-300 sm:px-6 md:flex-row lg:px-8">
          <p>© <CopyrightYear /> {siteConfig.name}. Tous droits réservés.</p>
          <nav aria-label="Liens légaux" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {footerLinks.legal.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-white hover:underline">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
