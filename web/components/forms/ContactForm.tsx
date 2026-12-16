'use client';

import { useEffect, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSearchParams } from 'next/navigation';
import { Check, CheckCircle2, Copy, Mail, MessageCircle, Send } from 'lucide-react';
import { contactSchema, type ContactInput } from '@/lib/validations';
import { services } from '@/data/services';
import { siteConfig } from '@/data/siteConfig';
import { cn, whatsappLink } from '@/lib/utils';

const inputClasses =
  'w-full rounded-xl border-0 bg-white px-4 py-3 text-anthracite shadow-sm ring-1 ring-surface-border-strong placeholder:text-anthracite-subtle focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:bg-surface';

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
  const preselectedSubject = searchParams.get('sujet') ?? '';
  const [prepared, setPrepared] = useState<{
    mailto: string;
    whatsapp: string;
    plainText: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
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

  const selectedService = useWatch({ control, name: 'service' });

  useEffect(() => {
    if (preselectedService && (preselectedService === 'autre' || services.some((s) => s.slug === preselectedService))) {
      setValue('service', preselectedService, { shouldValidate: false });
    }
  }, [preselectedService, setValue]);

  useEffect(() => {
    if (preselectedSubject === 'emploi') {
      setValue('sujet', 'Candidature spontanée — Emploi / Stage', { shouldValidate: false });
      if (!preselectedService) {
        setValue('service', 'autre', { shouldValidate: false });
      }
    }
  }, [preselectedSubject, preselectedService, setValue]);

  const onSubmit = (data: ContactInput) => {
    const serviceLabel =
      services.find((s) => s.slug === data.service)?.title ?? 'Autre / Demande générale';
    const body = [
      'Bonjour MIANODOO CONSULTING,',
      '',
      `Nom : ${data.nom}`,
      `Téléphone : ${data.telephone}`,
      `E-mail : ${data.email}`,
      `Service concerné : ${serviceLabel}`,
      '',
      'Message :',
      data.message,
    ].join('\n');

    const mailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent(`[${serviceLabel}] ${data.sujet}`)}&body=${encodeURIComponent(body)}`;
    const whatsapp = whatsappLink(`*${data.sujet}*\n\n${body}`);

    setPrepared({ mailto, whatsapp, plainText: `Objet : ${data.sujet}\n\n${body}` });
    setCopied(false);
    window.location.assign(mailto);
  };

  const handleCopy = async () => {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(prepared.plainText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  if (prepared) {
    return (
      <div role="status" className="rounded-2xl bg-accent-50 p-8 text-center ring-1 ring-accent-500/40">
        <CheckCircle2 className="mx-auto h-12 w-12 text-accent-600" aria-hidden="true" />
        <h2 className="mt-4 text-xl font-bold text-anthracite">Message prêt à être envoyé</h2>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-anthracite-muted">
          Votre messagerie devrait s’ouvrir avec vos coordonnées et votre message pré-remplis vers{' '}
          <strong className="text-anthracite">{siteConfig.email}</strong>. Si rien ne s’est ouvert,
          utilisez l’un des boutons ci-dessous :
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={prepared.mailto}
            className="inline-flex items-center gap-2 rounded-full bg-primary-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-600"
          >
            <Mail className="h-4 w-4" aria-hidden="true" /> Ouvrir ma messagerie
          </a>
          <a
            href={prepared.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-accent-500 px-5 py-3 text-sm font-bold text-accent-900 transition hover:bg-accent-400"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" /> Envoyer via WhatsApp
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-anthracite ring-1 ring-surface-border-strong transition hover:bg-surface"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-accent-600" aria-hidden="true" /> Copié !
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" /> Copier le message
              </>
            )}
          </button>
        </div>
        <button
          type="button"
          onClick={() => {
            setPrepared(null);
            reset();
          }}
          className="mt-6 text-sm font-semibold text-primary-700 hover:underline"
        >
          Préparer un autre message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="rounded-2xl bg-surface p-6 ring-1 ring-surface-border sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="nom" className="mb-1.5 block text-sm font-semibold text-anthracite">
            Nom complet <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <input id="nom" autoComplete="name" placeholder="Ex. Aya Kossi" {...register('nom')} className={inputClasses} aria-invalid={!!errors.nom} />
          <FieldError message={errors.nom?.message} />
        </div>
        <div>
          <label htmlFor="telephone" className="mb-1.5 block text-sm font-semibold text-anthracite">
            Téléphone <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <input id="telephone" type="tel" autoComplete="tel" placeholder="+228 90 00 00 00" {...register('telephone')} className={inputClasses} aria-invalid={!!errors.telephone} />
          <FieldError message={errors.telephone?.message} />
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-anthracite">
            E-mail professionnel <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <input id="email" type="email" autoComplete="email" placeholder="vous@entreprise.tg" {...register('email')} className={inputClasses} aria-invalid={!!errors.email} />
          <FieldError message={errors.email?.message} />
        </div>
        <div>
          <label htmlFor="service" className="mb-1.5 block text-sm font-semibold text-anthracite">
            Service intéressé <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <select id="service" {...register('service')} className={cn(inputClasses, !selectedService && 'text-anthracite-muted')} aria-invalid={!!errors.service} defaultValue="">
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
        <label htmlFor="sujet" className="mb-1.5 block text-sm font-semibold text-anthracite">
          Objet de votre demande <span aria-hidden="true" className="text-red-500">*</span>
        </label>
        <input id="sujet" placeholder="Ex. Devis pour la tenue de notre comptabilité" {...register('sujet')} className={inputClasses} aria-invalid={!!errors.sujet} />
        <FieldError message={errors.sujet?.message} />
      </div>

      <div className="mt-5">
        <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-anthracite">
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
        <label htmlFor="rgpd" className="flex cursor-pointer items-start gap-3 text-sm text-anthracite-muted">
          <input
            id="rgpd"
            type="checkbox"
            {...register('rgpd')}
            className="mt-0.5 h-4 w-4 shrink-0 rounded accent-primary-700"
            aria-invalid={!!errors.rgpd}
          />
          <span>
            J’accepte que ces informations soient utilisées pour traiter ma demande.{' '}
            <span aria-hidden="true" className="text-red-500">*</span>
          </span>
        </label>
        <FieldError message={errors.rgpd?.message} />
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary-700 px-6 py-3.5 font-semibold text-white shadow-sm transition hover:bg-primary-600 sm:w-auto"
      >
        <Send className="h-5 w-5" aria-hidden="true" /> Préparer l’envoi du message
      </button>
      <p className="mt-3 text-xs leading-relaxed text-anthracite-subtle">
        Votre message s’ouvrira prêt à envoyer par e-mail (avec option WhatsApp) sous 1 jour ouvré de délai de réponse.
      </p>
    </form>
  );
}
