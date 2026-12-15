'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Send } from 'lucide-react';
import { newsletterSchema, type NewsletterInput } from '@/lib/validations';

export function NewsletterForm({ variant = 'footer' }: { variant?: 'footer' | 'light' }) {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterInput>({
    resolver: zodResolver(newsletterSchema),
    mode: 'onBlur',
  });

  const onSubmit = async () => {
    // Démonstration : aucun envoi réel (pas de backend à cette étape).
    await new Promise((r) => setTimeout(r, 600));
    setSent(true);
    reset();
  };

  if (sent) {
    return (
      <p className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/15 px-4 py-3 text-sm font-medium text-emerald-300 ring-1 ring-emerald-400/30">
        <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
        Merci ! Votre inscription à la newsletter est enregistrée (démonstration).
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="w-full max-w-md">
      <div className="flex gap-2">
        <label htmlFor={`newsletter-email-${variant}`} className="sr-only">
          Votre adresse e-mail
        </label>
        <input
          id={`newsletter-email-${variant}`}
          type="email"
          placeholder="Votre adresse e-mail"
          autoComplete="email"
          {...register('email')}
          className="min-w-0 flex-1 rounded-full bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-primary-200 ring-1 ring-white/20 focus:outline-none focus:ring-2 focus:ring-white"
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-primary-800 transition hover:bg-primary-50 disabled:opacity-60"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          {isSubmitting ? 'Envoi…' : 'S’abonner'}
        </button>
      </div>
      {errors.email ? (
        <p role="alert" className="mt-2 text-sm text-red-300">
          {errors.email.message}
        </p>
      ) : null}
      <p className="mt-2 text-xs text-primary-200">
        Nos actualités, sans spam. Désinscription possible à tout moment (démonstration).
      </p>
    </form>
  );
}
