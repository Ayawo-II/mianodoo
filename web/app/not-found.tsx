import { ArrowRight, SearchX } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section className="flex flex-1 items-center justify-center bg-surface px-4 py-24">
      <div className="max-w-lg text-center">
        <SearchX className="mx-auto h-14 w-14 text-primary-500" aria-hidden="true" />
        <p className="mt-6 text-sm font-bold tracking-[0.25em] text-primary-700 uppercase">Erreur 404</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-anthracite">Page introuvable</h1>
        <p className="mt-4 leading-relaxed text-anthracite-muted">
          La page que vous cherchez n’existe pas ou a été déplacée. Revenez à l’accueil ou parcourez
          nos services.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" size="lg">
            Retour à l’accueil <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href="/services" size="lg" variant="outline">
            Nos services
          </ButtonLink>
          <ButtonLink href="/contact" size="lg" variant="outline">
            Nous contacter
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
