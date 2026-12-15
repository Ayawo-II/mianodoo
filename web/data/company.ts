import type { Advantage, ApproachStep, TeamMember } from '@/types';

export const stats = [
  { value: '5', label: 'Pôles d’expertise intégrés' },
  { value: '100 %', label: 'Accompagnement de proximité au Togo' },
  { value: '360°', label: 'Gestion d’entreprise : finance, RH, projets, tech' },
  { value: '2025', label: 'Année de fondation — une équipe déjà expérimentée' },
];

export const advantages: Advantage[] = [
  {
    id: 'pluridisciplinarite',
    title: 'Une expertise pluridisciplinaire',
    description:
      'Comptabilité, fiscalité, RH, projets, marchés publics et technologie réunis sous un même toit : vos sujets sont traités de façon cohérente, sans ruptures entre cabinets.',
    icon: 'Layers',
  },
  {
    id: 'proximite',
    title: 'Proximité & réactivité',
    description:
      'Basés au Togo, nous connaissons le terrain : administration fiscale, CNSS, code des marchés publics, réalités des PME et des organisations publiques.',
    icon: 'MapPin',
  },
  {
    id: 'conformite',
    title: 'Conformité sans compromis',
    description:
      'OHADA/SYSCOHADA, droit social togolais, commande publique UEMOA : nous sécurisons vos obligations pour que vous puissiez vous concentrer sur votre activité.',
    icon: 'ShieldCheck',
  },
  {
    id: 'orientation-resultats',
    title: 'Orienté résultats mesurables',
    description:
      'Des livrables clairs, des délais tenus, des tableaux de bord exploitables : nous nous jugeons sur ce que nous produisons pour vous, pas sur le volume de réunions.',
    icon: 'Target',
  },
  {
    id: 'outils-numeriques',
    title: 'Des outils numériques',
    description:
      'Reporting collaboratif, dématérialisation, tableaux de bord : nous travaillons avec des outils modernes et formons vos équipes à les adopter.',
    icon: 'MonitorSmartphone',
  },
  {
    id: 'confidentialite',
    title: 'Confidentialité absolue',
    description:
      'Chiffres, paie, stratégie : vos données sont traitées avec la plus stricte confidentialité, dans le respect de vos obligations et de notre déontologie.',
    icon: 'Lock',
  },
];

export const approachSteps: ApproachStep[] = [
  {
    id: 'ecoute',
    number: '01',
    title: 'Écoute & cadrage',
    description:
      'Nous partons de votre besoin réel : échanges, diagnostic documentaire et compréhension de vos contraintes, de vos délais et de vos risques.',
  },
  {
    id: 'proposition',
    number: '02',
    title: 'Proposition sur mesure',
    description:
      'Une proposition claire : périmètre, livrables, calendrier, honoraires. Sans jargon, sans surprise, avec des options si elles existent.',
  },
  {
    id: 'realisation',
    number: '03',
    title: 'Réalisation',
    description:
      'Exécution par les experts du pôle concerné, pilotage rapproché et points d’avancement réguliers avec vos équipes.',
  },
  {
    id: 'suivi',
    number: '04',
    title: 'Suivi & capitalisation',
    description:
      'Revue des livrables, transfert de compétences et recommandations d’amélioration pour que le bénéfice dure après la mission.',
  },
];

export const valeurs = [
  {
    title: 'Rigueur',
    description:
      'Des chiffres justes, des dossiers complets, des procédures respectées. La rigueur est notre signature.',
  },
  {
    title: 'Intégrité',
    description:
      'Nous disons ce que nous savons, signalons ce qui ne va pas et refusons les raccourcis douteux.',
  },
  {
    title: 'Confiance',
    description:
      'La relation se construit dans la durée : transparent sur les honoraires, disponible, joignable.',
  },
  {
    title: 'Exigence utile',
    description:
      'Viser l’excellence sans complexifier : des solutions applicables par vos équipes, dès le lendemain.',
  },
];

export const timeline = [
  {
    year: '2025',
    title: 'Création de MIANODOO CONSULTING SARL',
    description:
      'Fondation au Togo avec une conviction : réunir finance, RH, projets et technologie dans un cabinet de proximité, pensé pour les PME, les organisations et les entités publiques.',
  },
  {
    year: '2025',
    title: 'Lancement des 5 pôles d’expertise',
    description:
      'Expertise comptable & fiscale, ressources humaines, gestion de projets, marchés publics et solutions technologiques : une offre intégrée dès le départ.',
  },
  {
    year: 'Aujourd’hui',
    title: 'Un cabinet en développement',
    description:
      'Nous structurons nos références et notre équipe pluridisciplinaire pour accompagner durablement les organisations du Togo et de la sous-région.',
  },
];

/**
 * Équipe de démonstration — remplacer par les portraits et bios réels
 * (avec l’accord des personnes concernées) avant publication.
 */
export const team: TeamMember[] = [
  {
    id: 'direction',
    name: 'Direction du cabinet',
    role: 'Associé fondateur — Pilotage & stratégie',
    bio: 'Vision et coordination des 5 pôles d’expertise. Interlocuteur privilégié des dirigeants et des directions générales. (Profil de démonstration)',
    image:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'comptabilite',
    name: 'Pôle Comptabilité & Fiscalité',
    role: 'Expertise comptable, audit & fiscalité',
    bio: 'Tenue/révision comptable OHADA, comptes annuels, audit et accompagnement fiscal, des PME aux organisations structurées. (Profil de démonstration)',
    image:
      'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'rh',
    name: 'Pôle Ressources Humaines',
    role: 'Paie, recrutement & développement RH',
    bio: 'Administration du personnel, paie, recrutement, formation et conformité sociale dans le respect du droit togolais. (Profil de démonstration)',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'projets-marches',
    name: 'Pôle Projets & Marchés Publics',
    role: 'Gestion de projets, PMO & commande publique',
    bio: 'Pilotage de programmes, cadrage et suivi-évaluation, assistance à la passation des marchés publics et sécurisation juridique. (Profil de démonstration)',
    image:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'tech',
    name: 'Pôle Solutions Technologiques',
    role: 'ERP/CRM, développement & digitalisation',
    bio: 'Déploiement de logiciels de gestion, applications sur mesure, BI et cybersécurité, avec formation des utilisateurs. (Profil de démonstration)',
    image:
      'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=800&q=80',
  },
];
