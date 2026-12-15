import type { Service } from '@/types';

export const services: Service[] = [
  {
    id: 'comptabilite-fiscale',
    slug: 'comptabilite-fiscale',
    title: 'Expertise Comptable & Fiscale',
    shortDescription: 'Tenue de livres, préparation des états financiers, audit comptable, optimisation et déclarations fiscales.',
    fullDescription: `Notre pôle expertise comptable et fiscale vous accompagne dans la gestion rigoureuse de vos obligations comptables et fiscales. Nous mettons notre expertise au service de votre performance financière.

**Nos interventions couvrent :**

• **Tenue et révision comptable** : Organisation de votre comptabilité selon les normes OHADA/IFRS, révision des comptes, établissement des situations intermédiaires.
• **Établissement des comptes annuels** : Bilan, compte de résultat, annexes, tableau de financement, rapport de gestion.
• **Audit et commissariat aux comptes** : Audit légal, audit contractuel, audit d'acquisition, certification des comptes.
• **Fiscalité des entreprises** : Optimisation fiscale, déclarations fiscales (IS, TVA, IRPP, TS, CFE), assistance aux contrôles fiscaux, contentieux fiscal.
• **Conseil en gestion financière** : Tableaux de bord, business plans, recherche de financement, évaluation d'entreprises.`,
    icon: 'Calculator',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Conformité OHADA / IFRS',
      'Déclarations fiscales mensuelles & annuelles',
      'Audit légal et contractuel',
      'Optimisation de la charge fiscale',
      'Accompagnement contrôles fiscaux',
      'Tableaux de bord de gestion',
      'Business plans & prévisionnels',
      'Évaluation d\'entreprises',
    ],
    benefits: [
      'Équipe d\'experts-comptables certifiés',
      'Veille réglementaire permanente',
      'Outils numériques collaboratifs',
      'Réactivité et disponibilité',
      'Approche proactive de conseil',
      'Confidentialité absolue',
    ],
    ctaText: 'Discuter de votre comptabilité',
    ctaHref: '/contact?service=comptabilite-fiscale',
  },
  {
    id: 'ressources-humaines',
    slug: 'ressources-humaines',
    title: 'Gestion des Ressources Humaines',
    shortDescription: 'Gestion de paie, recrutement, formation, gestion des carrières, conformité sociale et dialogue social.',
    fullDescription: `Le capital humain est votre actif le plus précieux. Notre pôle RH vous aide à le valoriser tout en assurant la conformité sociale de votre structure.

**Nos domaines d'intervention :**

• **Administration du personnel & paie** : Établissement des bulletins de paie, déclarations sociales (CNSS, OTR), gestion des contrats, soldes de tout compte.
• **Recrutement & intégration** : Définition des profils, sourcing, sélection, tests psychotechniques, onboarding.
• **Formation & développement** : Plan de formation, bilans de compétences, coaching, développement du leadership.
• **Gestion des carrières & mobilité** : GPEC, entretiens annuels, gestion des talents, plans de succession.
• **Relations sociales & conformité** : Règlement intérieur, délégués du personnel, négociations collectives, contentieux prud'homaux.
• **SIRH & digitalisation** : Mise en place d'outils RH, dématérialisation, reporting social.`,
    icon: 'Users',
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Gestion complète de la paie',
      'Recrutement sur mesure',
      'Plans de formation financés',
      'Conformité Code du travail togolais',
      'Gestion des conflits sociaux',
      'Mise en place SIRH',
      'Externalisation RH (partielle/totale)',
      'Audit social & conformité',
    ],
    benefits: [
      'Maîtrise du droit social togolais',
      'Réseau de candidats qualifiés',
      'Outils digitaux performants',
      'Accompagnement contentieux',
      'Veille juridique sociale',
      'Approche humaine et éthique',
    ],
    ctaText: 'Optimiser votre gestion RH',
    ctaHref: '/contact?service=ressources-humaines',
  },
  {
    id: 'gestion-projets',
    slug: 'gestion-projets',
    title: 'Gestion de Projets',
    shortDescription: 'Planification, suivi-évaluation, gestion des risques, méthodologies agiles et waterfall, PMO.',
    fullDescription: `De l'idée à la réalisation, nous structurons et pilotons vos projets pour garantir leur succès dans les délais et budgets impartis.

**Notre approche projet :**

• **Cadrage & planification** : Étude de faisabilité, charte projet, WBS, diagramme de Gantt, budget prévisionnel.
• **Exécution & suivi** : Pilotage quotidien, réunions de comité, tableaux de bord, gestion des changements.
• **Gestion des risques & qualité** : Matrice des risques, plans de mitigation, assurance qualité, audits projet.
• **Méthodologies** : Waterfall (PMI/PRINCE2), Agile (Scrum/Kanban), Hybride selon la nature du projet.
• **PMO & portefeuille projets** : Mise en place bureau de projets, priorisation, reporting direction.
• **Clôture & capitalisation** : Revue post-projet, leçons apprises, documentation, transfert compétences.`,
    icon: 'ClipboardList',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Certification PMP / PRINCE2',
      'Maîtrise Agile (Scrum, Kanban)',
      'Outils : MS Project, Jira, Monday, Notion',
      'Gestion risques & changements',
      'Reporting direction & parties prenantes',
      'PMO externalisé',
      'Formation équipes projet',
      'Audit & redressement projets',
    ],
    benefits: [
      'Chefs de projet seniors certifiés',
      'Adaptation à votre culture',
      'Transparence & visibilité temps réel',
      'Maîtrise coûts & délais',
      'Transfert de compétences',
      'Méthodologie sur mesure',
    ],
    ctaText: 'Lancer votre projet',
    ctaHref: '/contact?service=gestion-projets',
  },
  {
    id: 'marches-publics',
    slug: 'marches-publics',
    title: 'Marchés Publics & Solutions Tech',
    shortDescription: 'Assistance à la passation, rédaction dossiers, veille, contentieux, formation, conformité réglementaire.',
    fullDescription: `Naviguez sereinement dans la complexité des marchés publics. Nous sécurisons vos procédures d'achat et de vente publique.

**Expertise marchés publics :**

• **Conseil & stratégie achats** : Planification des achats, choix de la procédure, analyse des besoins.
• **Rédaction des pièces du dossier** : DCE, CCTP, CCAP, bordereau des prix, grille d'analyse.
• **Passation & suivi** : Publication, réception des offres, analyse, négociation, attribution, notification.
• **Exécution contractuelle** : Ordres de service, avenants, réception des prestations, règlement.
• **Contentieux & recours** : Pré-contentieux, référés, recours gracieux, représentation devant les juridictions.
• **Formation & certification** : Formation agents, préparation certification, audit conformité.
• **Veille réglementaire** : Code des marchés publics, directives UEMOA, jurisprudence.`,
    icon: 'Gavel',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Maîtrise Code marchés publics Togo/UEMOA',
      'Rédaction DCE complète',
      'Analyse offres & rapport d\'analyse',
      'Gestion contentieux & référés',
      'Formation certifiante agents',
      'Audit conformité achats',
      'Digitalisation processus (e-procurement)',
      'Conseil stratégie achats publics',
    ],
    benefits: [
      'Experts certifiés marchés publics',
      'Expérience acheteurs & soumissionnaires',
      'Taux de réussite contentieux élevé',
      'Outils de veille réglementaire',
      'Réseau partenaires juridiques',
      'Approche préventive des risques',
    ],
    ctaText: 'Sécuriser vos marchés',
    ctaHref: '/contact?service=marches-publics',
  },
  {
    id: 'solutions-technologiques',
    slug: 'solutions-technologiques',
    title: 'Solutions Technologiques',
    shortDescription: 'Logiciels de gestion, ERP, CRM, digitalisation processus, développement sur mesure, infrastructure IT.',
    fullDescription: `La technologie au service de votre performance. Nous concevons et déployons des solutions numériques adaptées à vos métiers.

**Notre offre tech :**

• **ERP & Logiciels de gestion** : Implémentation Odoo, Sage, solutions métiers (comptabilité, RH, stock, production).
• **CRM & Relation client** : Déploiement CRM, automatisation marketing, service client, analytics.
• **Développement sur mesure** : Applications web/mobile, API, portails clients/fournisseurs, extranets.
• **Digitalisation processus** : Dématérialisation, workflow, signature électronique, GED.
• **Infrastructure & Cloud** : Audit SI, hébergement, sauvegarde, sécurité, supervision.
• **Data & Business Intelligence** : Entrepôts de données, tableaux de bord Power BI/Tableau, KPIs.
• **Cybersécurité** : Audit sécurité, sensibilisation, mise en conformité RGPD, plan de reprise.`,
    icon: 'Cpu',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Partenaire Odoo / Sage certifié',
      'Développement full-stack (React, Node, Python)',
      'Apps mobiles (React Native, Flutter)',
      'Architecture cloud (AWS, Azure, OVH)',
      'BI & Data visualisation',
      'Cybersécurité & conformité',
      'Maintenance & support 24/7',
      'Formation utilisateurs',
    ],
    benefits: [
      'Équipe tech sénior full-stack',
      'Approche métier d\'abord',
      'Solutions évolutives & maintenables',
      'Propriété du code client',
      'Méthodologie Agile',
      'Support réactif local',
    ],
    ctaText: 'Digitaliser votre entreprise',
    ctaHref: '/contact?service=solutions-technologiques',
  },
];

export const getServiceBySlug = (slug: string): Service | undefined => {
  return services.find((s) => s.slug === slug);
};

export const getRelatedServices = (currentSlug: string, count = 3): Service[] => {
  return services.filter((s) => s.slug !== currentSlug).slice(0, count);
};