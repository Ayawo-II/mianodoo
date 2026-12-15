import { z } from 'zod';

export const contactSchema = z.object({
  nom: z.string().min(2, 'Veuillez indiquer votre nom (2 caractères minimum).'),
  email: z.string().email('Adresse e-mail invalide.'),
  telephone: z
    .string()
    .min(8, 'Numéro de téléphone trop court.')
    .regex(/^[+0-9\s().-]+$/, 'Format de téléphone invalide.'),
  service: z.string().min(1, 'Veuillez choisir un service.'),
  sujet: z.string().min(3, 'Veuillez préciser l’objet de votre demande.'),
  message: z.string().min(20, 'Votre message doit comporter au moins 20 caractères.'),
  rgpd: z.boolean().refine((v) => v, {
    message: 'Vous devez accepter le traitement de vos données pour nous contacter.',
  }),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const newsletterSchema = z.object({
  email: z.string().email('Adresse e-mail invalide.'),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;
