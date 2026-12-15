import type { SiteConfig } from '@/types';

export const siteConfig: SiteConfig = {
  name: 'MIANODOO CONSULTING SARL',
  description: 'Votre partenaire de confiance pour tous vos besoins en gestion d\'entreprise au Togo et dans la sous-région. Expertise comptable, fiscalité, RH, gestion de projets, marchés publics et solutions technologiques.',
  url: 'https://mianodoo.com',
  ogImage: '/images/og-image.jpg',
  phone: '+228 79 57 11 11',
  email: 'contact@mianodoo.com',
  address: 'Rue des Jeunes, Quartier Klémé, Djagblé, Zio1, TOGO',
  whatsapp: '22879571111',
  social: {
    linkedin: 'https://linkedin.com/company/mianodoo',
    facebook: 'https://facebook.com/mianodoo',
    twitter: 'https://twitter.com/mianodoo',
  },
};

export const navLinks = [
  { href: '/', label: 'Accueil' },
  { href: '/a-propos', label: 'À propos' },
  { href: '/services', label: 'Services' },
  { href: '/realisations', label: 'Réalisations' },
  { href: '/actualites', label: 'Actualités' },
  { href: '/contact', label: 'Contact' },
];

export const footerLinks = {
  quick: [
    { href: '/', label: 'Accueil' },
    { href: '/services', label: 'Services' },
    { href: '/a-propos', label: 'À propos' },
    { href: '/equipe', label: 'Équipe' },
    { href: '/contact', label: 'Contact' },
  ],
  services: [
    { href: '/services/comptabilite-fiscale', label: 'Expertise Comptable & Fiscale' },
    { href: '/services/ressources-humaines', label: 'Ressources Humaines' },
    { href: '/services/gestion-projets', label: 'Gestion de Projets' },
    { href: '/services/marches-publics', label: 'Marchés Publics' },
    { href: '/services/solutions-technologiques', label: 'Solutions Technologiques' },
  ],
  legal: [
    { href: '/mentions-legales', label: 'Mentions légales' },
    { href: '/politique-confidentialite', label: 'Politique de confidentialité' },
    { href: '/conditions-utilisation', label: 'Conditions d\'utilisation' },
  ],
};