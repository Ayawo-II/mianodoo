import type { Realisation } from '@/types';

/**
 * Réalisations de démonstration — clients anonymisés / contenus illustratifs.
 * À remplacer par les références réelles autorisées par les clients.
 */
export const realisations: Realisation[] = [
  {
    id: 'audit-comptable-ong-regionale',
    title: 'Audit comptable & mise en conformité OHADA',
    client: 'ONG régionale (client anonyme — démonstration)',
    sector: 'Secteur associatif & bailleurs',
    description:
      'Mission complète de révision comptable, établissement des comptes annuels SYSCOHADA et appui à la préparation d’un audit bailleur. Mise en place d’un calendrier de clôture et d’un dossier de travail documenté.',
    services: ['Comptabilité', 'Audit', 'Fiscalité'],
    image:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80',
    year: '2025',
    testimonial: {
      text: 'Un travail rigoureux qui a sécurisé notre reporting vis-à-vis des bailleurs. (Témoignage de démonstration)',
      author: 'Direction administrative et financière',
      role: 'ONG partenaire — Lomé',
    },
  },
  {
    id: 'externalisation-paie-80-salaries',
    title: 'Externalisation de la paie pour 80 collaborateurs',
    client: 'PME industrielle (client anonyme — démonstration)',
    sector: 'Industrie & production',
    description:
      'Reprise complète de la paie : paramétrage des grilles, bulletins, déclarations CNSS/OTR et reporting mensuel à la direction. Réduction des délais de traitement et des erreurs de paie.',
    services: ['Ressources Humaines', 'Paie'],
    image:
      'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80',
    year: '2025',
  },
  {
    id: 'pmo-programme-infrastructure',
    title: 'Mise en place d’un PMO pour un programme d’infrastructure',
    client: 'Entité publique (client anonyme — démonstration)',
    sector: 'Secteur public & infrastructures',
    description:
      'Structuration du portefeuille de projets : charte PMO, modèles de reporting, comité de pilotage, matrice des risques et tableau de bord consolidé pour la direction générale.',
    services: ['Gestion de Projets'],
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    year: '2024',
    testimonial: {
      text: 'Le PMO a donné à la direction une visibilité enfin consolidée sur l’ensemble du portefeuille. (Témoignage de démonstration)',
      author: 'Directeur des programmes',
      role: 'Entité publique — Togo',
    },
  },
  {
    id: 'assistance-passation-marches',
    title: 'Assistance à la passation de marchés publics',
    client: 'Autorité contractante (client anonyme — démonstration)',
    sector: 'Commande publique',
    description:
      'Rédaction du dossier d’appel à concurrence, analyse des offres et appui à la sécurisation juridique des procédures, en conformité avec le code des marchés publics.',
    services: ['Marchés Publics'],
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
    year: '2024',
  },
  {
    id: 'erp-crm-pme-distribution',
    title: 'Déploiement ERP & CRM pour une PME de distribution',
    client: 'PME de distribution (client anonyme — démonstration)',
    sector: 'Commerce & distribution',
    description:
      'Cadrage, paramétrage et déploiement d’un ERP intégrant comptabilité, stock et ventes, couplé à un CRM. Formation des équipes et mise en place des tableaux de bord de gestion.',
    services: ['Solutions Technologiques', 'Comptabilité'],
    image:
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80',
    year: '2025',
  },
  {
    id: 'recrutement-cadres-formation',
    title: 'Recrutement de cadres & plan de formation',
    client: 'Groupe de services (client anonyme — démonstration)',
    sector: 'Services aux entreprises',
    description:
      'Recrutement de plusieurs cadres (finance, opérations, RH), définition des fiches de poste, tests et accompagnement à l’intégration. Élaboration d’un plan de formation annuel.',
    services: ['Ressources Humaines', 'Formation'],
    image:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
    year: '2024',
  },
];

export const secteurs = [
  'Tous les secteurs',
  ...Array.from(new Set(realisations.map((r) => r.sector))),
];

export const getFeaturedRealisations = (count = 3) => realisations.slice(0, count);
