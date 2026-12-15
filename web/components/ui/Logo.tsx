import Link from 'next/link';
import { Building2 } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * Logo provisoire (texte + icône).
 * Remplacement prévu : déposer le fichier officiel dans `public/images/logo.png`
 * puis afficher une balise <Image src="/images/logo.png" ... /> ici.
 */
export function Logo({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 rounded-lg" aria-label="MIANODOO CONSULTING SARL — Accueil">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-700 text-white shadow-sm transition-colors group-hover:bg-primary-800">
        <Building2 className="h-6 w-6" aria-hidden="true" />
      </span>
      <span className="leading-none">
        <span className={cn('block text-lg font-extrabold tracking-wide', tone === 'dark' ? 'text-primary-900' : 'text-white')}>
          MIANODOO
        </span>
        <span className={cn('mt-1 block text-[10px] font-bold tracking-[0.28em] uppercase', tone === 'dark' ? 'text-slate-500' : 'text-primary-200')}>
          Consulting SARL
        </span>
      </span>
    </Link>
  );
}
