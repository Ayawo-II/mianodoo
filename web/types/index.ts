export interface Service {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  image: string;
  features: string[];
  benefits: string[];
  ctaText: string;
  ctaHref: string;
}

export interface Actualite {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  image: string;
  author: string;
}

export interface Realisation {
  id: string;
  title: string;
  client: string;
  sector: string;
  description: string;
  services: string[];
  image: string;
  year: string;
  testimonial?: {
    text: string;
    author: string;
    role: string;
  };
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  linkedin?: string;
  email?: string;
}

export interface Advantage {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface ApproachStep {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface ContactFormData {
  nom: string;
  email: string;
  telephone: string;
  service: string;
  sujet: string;
  message: string;
  rgpd: boolean;
}

export interface NewsletterFormData {
  email: string;
}

export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  ogImage: string;
  phone: string;
  email: string;
  address: string;
  whatsapp: string;
  social: {
    linkedin: string;
    facebook: string;
    twitter: string;
  };
}