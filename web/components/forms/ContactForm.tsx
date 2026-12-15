'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { contactSchema, type ContactInput } from '@/lib/validations';
import { services } from '@/data/services';
import { cn } from '@/lib/utils';

const inputClasses =
  'w-full rounded-xl border-0 bg-white px-4 py-3 text-slate-900 shadow-sm ring-1 ring-slate-300 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-600 disabled:bg-slate-50';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1.5 text-sm font-medium text-red-600">
      {message}
    </p>
  );
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get('service') ?? '';
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: 'onBlur',
    defaultValues: {
      nom: '',
      email: '',
      telephone: '',
      service: '',
      sujet: '',
      message: '',
      rgpd: false,
    },
  });

  useEffect(() => {
    if (preselectedService && services.some((s) => s.slug === preselectedService)) {
      setValue('service', preselectedService, { shouldValidate: false });
    }
  }, [preselectedService, setValue]);

  const onSubmit = async () => {
    // Démonstration : aucun envoi réel sans backend. Le branchement API viendra ensuite.
    await new Promise((r) => setTimeout(r, 800));
    setSent(true);
    reset();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (sent) {
    return (
      <div role="status" className="rounded-2xl bg-emerald-50 p-8 text-center ring-1 ring-emerald-200">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" aria-hidden="true" />
        <h2 className="mt-4 text-xl font-bold text-slate-900">Message prêt à être envoyé</h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
          Merci pour votre message. Ceci est une démonstration : le formulaire n’est pas encore
          connecté à notre messagerie. Pour une réponse immédiate, appelez le{' '}
          <strong>+228 79 57 11 11</strong> ou écrivez à{' '}
          <a href="mailto:contact@mianodoo.com" className="font-semibold text-primary-700 underline">
            contact@mianodoo.com
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 rounded-full bg-primary-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-800"
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="rounded-2xl bg-slate-50 p-6 ring-1 ring-slate-200 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="nom" className="mb-1.5 block text-sm font-semibold text-slate-800">
            Nom complet <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <input id="nom" autoComplete="name" placeholder="Ex. Aya Kossi" {...register('nom')} className={inputClasses} aria-invalid={!!errors.nom} />
          <FieldError message={errors.nom?.message} />
        </div>
        <div>
          <label htmlFor="telephone" className="mb-1.5 block text-sm font-semibold text-slate-800">
            Téléphone <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <input id="telephone" type="tel" autoComplete="tel" placeholder="+228 90 00 00 00" {...register('telephone')} className={inputClasses} aria-invalid={!!errors.telephone} />
          <FieldError message={errors.telephone?.message} />
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-slate-800">
            E-mail professionnel <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <input id="email" type="email" autoComplete="email" placeholder="vous@entreprise.tg" {...register('email')} className={inputClasses} aria-invalid={!!errors.email} />
          <FieldError message={errors.email?.message} />
        </div>
        <div>
          <label htmlFor="service" className="mb-1.5 block text-sm font-semibold text-slate-800">
            Service intéressé <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <select id="service" {...register('service')} className={cn(inputClasses, !preselectedService && 'text-slate-500')} aria-invalid={!!errors.service} defaultValue="">
            <option value="" disabled>
              Choisir un service…
            </option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
            <option value="autre">Autre / Je ne sais pas encore</option>
          </select>
          <FieldError message={errors.service?.message} />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="sujet" className="mb-1.5 block text-sm font-semibold text-slate-800">
          Objet de votre demande <span aria-hidden="true" className="text-red-500">*</span>
        </label>
        <input id="sujet" placeholder="Ex. Devis pour la tenue de notre comptabilité" {...register('sujet')} className={inputClasses} aria-invalid={!!errors.sujet} />
        <FieldError message={errors.sujet?.message} />
      </div>

      <div className="mt-5">
        <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-slate-800">
          Votre message <span aria-hidden="true" className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          rows={6}
          placeholder="Décrivez brièvement votre besoin, vos délais et le contexte de votre organisation…"
          {...register('message')}
          className={cn(inputClasses, 'resize-y')}
          aria-invalid={!!errors.message}
        />
        <FieldError message={errors.message?.message} />
      </div>

      <div className="mt-5">
        <label htmlFor="rgpd" className="flex cursor-pointer items-start gap-3 text-sm text-slate-600">
          <input
            id="rgpd"
            type="checkbox"
            {...register('rgpd')}
            className="mt-0.5 h-4 w-4 shrink-0 rounded accent-primary-700"
            aria-invalid={!!errors.rgpd}
          />
          <span>
            J’accepte que mes informations soient utilisées pour traiter ma demande.{' '}
            <span aria-hidden="true" className="text-red-500">*</span>
          </span>
        </label>
        <FieldError message={errors.rgpd?.message} />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary-700 px-6 py-3.5 font-semibold text-white shadow-sm transition hover:bg-primary-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Envoi en cours…
          </>
        ) : (
          <>
            <Send className="h-5 w-5" aria-hidden="true" /> Envoyer le message
          </>
        )}
      </button>
      <p className="mt-3 text-xs leading-relaxed text-slate-500">
        Réponse sous 1 jour ouvré (démonstration : aucun message n’est réellement transmis à cette étape).
      </p>
    </form>
  );
}
