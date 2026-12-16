import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CalendarDays } from 'lucide-react';
import type { Actualite } from '@/types';
import { formatDateFr } from '@/lib/utils';

export function ActualiteCard({ actualite }: { actualite: Actualite }) {
  return (
    <Link
      href={`/actualites/${actualite.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-surface-border transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:ring-primary-500/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
    >
      <div className="relative h-48 overflow-hidden">
        <Image
          src={actualite.image}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-4 left-4 rounded-full bg-primary-700 px-3 py-1 text-xs font-semibold text-white shadow">
          {actualite.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="inline-flex items-center gap-1.5 text-xs font-medium text-anthracite-subtle">
          <CalendarDays className="h-3.5 w-3.5 text-primary-600" aria-hidden="true" />
          {formatDateFr(actualite.date)} · {actualite.author}
        </p>
        <h3 className="mt-2 text-lg font-bold text-balance text-anthracite group-hover:text-primary-700">
          {actualite.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-anthracite-muted">{actualite.excerpt}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700">
          Lire l’article
          <ArrowRight className="h-4 w-4 text-accent-600 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
