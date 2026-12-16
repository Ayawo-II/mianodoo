'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Mail, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { services } from '@/data/services';
import { navLinks, siteConfig } from '@/data/siteConfig';
import { whatsappLink } from '@/lib/utils';
import { Logo } from '@/components/ui/Logo';
import { cn } from '@/lib/utils';

function isActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(href + '/');
}

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Réinitialiser les menus à chaque changement de route (pattern React :
  // ajuster l’état pendant le rendu plutôt que dans un effet).
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMobileOpen(false);
    setServicesOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50">
      {/* Barre supérieure */}
      <div className="border-b-2 border-primary-500 bg-primary-800 text-primary-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-xs sm:px-6 sm:text-sm lg:px-8">
          <p className="hidden md:block">
            Expertise comptable · RH · Gestion de projets · Marchés publics · Tech — Togo &amp; sous-région
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`} className="inline-flex items-center gap-1.5 hover:text-white">
              <Phone className="h-3.5 w-3.5 text-primary-300" aria-hidden="true" /> {siteConfig.phone}
            </a>
            <a href={`mailto:${siteConfig.email}`} className="inline-flex items-center gap-1.5 hover:text-white">
              <Mail className="h-3.5 w-3.5 text-primary-300" aria-hidden="true" /> {siteConfig.email}
            </a>
            <a
              href={whatsappLink('Bonjour MIANODOO CONSULTING, je souhaite échanger sur un besoin.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-accent-300 hover:text-accent-200"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" /> WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Navigation principale */}
      <div
        className={cn(
          'border-b border-surface-border bg-white/95 backdrop-blur transition-shadow',
          scrolled && 'shadow-md',
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Logo />

          <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) =>
              link.href === '/services' ? (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    onClick={() => setServicesOpen((v) => !v)}
                    className={cn(
                      'inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold transition-colors',
                      isActive(pathname, '/services')
                        ? 'bg-primary-50 text-primary-700'
                        : 'text-anthracite hover:bg-primary-50 hover:text-primary-700',
                    )}
                  >
                    Services
                    <ChevronDown
                      className={cn('h-4 w-4 transition-transform', servicesOpen && 'rotate-180')}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-0 top-full w-80 pt-2"
                      >
                        <div className="overflow-hidden rounded-2xl bg-white p-2 shadow-xl ring-1 ring-surface-border">
                          {services.map((s) => (
                            <Link
                              key={s.slug}
                              href={`/services/${s.slug}`}
                              className="block rounded-xl px-4 py-3 hover:bg-primary-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                            >
                              <span className="block text-sm font-semibold text-anthracite">{s.title}</span>
                              <span className="mt-0.5 line-clamp-1 block text-xs text-anthracite-muted">{s.shortDescription}</span>
                            </Link>
                          ))}
                          <Link
                            href="/services"
                            className="mt-1 block rounded-xl bg-primary-50 px-4 py-3 text-sm font-semibold text-primary-700 hover:bg-primary-100"
                          >
                            Voir tous les services →
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(pathname, link.href) ? 'page' : undefined}
                  className={cn(
                    'rounded-full px-4 py-2 text-sm font-semibold transition-colors',
                    isActive(pathname, link.href)
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-anthracite hover:bg-primary-50 hover:text-primary-700',
                  )}
                >
                  {link.label}
                </Link>
              ),
            )}
            <Link
              href="/contact"
              className="ml-2 inline-flex items-center gap-2 rounded-full bg-primary-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-primary-600"
            >
              Demander un devis
            </Link>
          </nav>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-anthracite ring-1 ring-surface-border hover:bg-primary-50 lg:hidden"
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 top-[104px] z-40 overflow-y-auto bg-white lg:hidden"
          >
            <nav aria-label="Navigation mobile" className="px-4 py-4 sm:px-6">
              {navLinks.map((link) =>
                link.href === '/services' ? (
                  <div key={link.href} className="border-b border-surface-border">
                    <button
                      type="button"
                      aria-expanded={mobileServicesOpen}
                      onClick={() => setMobileServicesOpen((v) => !v)}
                      className="flex w-full items-center justify-between py-4 text-left text-base font-semibold text-anthracite"
                    >
                      Services
                      <ChevronDown className={cn('h-5 w-5 transition-transform', mobileServicesOpen && 'rotate-180')} aria-hidden="true" />
                    </button>
                    <AnimatePresence>
                      {mobileServicesOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="pb-3 pl-3">
                            <Link href="/services" className="block py-2.5 text-sm font-semibold text-primary-700">
                              Tous les services
                            </Link>
                            {services.map((s) => (
                              <Link key={s.slug} href={`/services/${s.slug}`} className="block py-2.5 text-sm text-anthracite-muted hover:text-primary-700">
                                {s.title}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive(pathname, link.href) ? 'page' : undefined}
                    className={cn(
                      'block border-b border-surface-border py-4 text-base font-semibold',
                      isActive(pathname, link.href) ? 'text-primary-700' : 'text-anthracite',
                    )}
                  >
                    {link.label}
                  </Link>
                ),
              )}
              <div className="mt-6 flex flex-col gap-3 pb-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-primary-700 px-6 py-3.5 font-semibold text-white hover:bg-primary-600"
                >
                  Demander un devis
                </Link>
                <a
                  href={whatsappLink('Bonjour MIANODOO CONSULTING, je souhaite échanger sur un besoin.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-500 px-6 py-3.5 font-bold text-accent-900 hover:bg-accent-400"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" /> Discuter sur WhatsApp
                </a>
                <p className="pt-2 text-center text-sm text-anthracite-muted">
                  {siteConfig.phone} · {siteConfig.email}
                </p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
