import Image from 'next/image';
import { Building2, CalendarRange } from 'lucide-react';
import type { Realisation } from '@/types';

export function RealisationCard({ realisation }: { realisation: Realisation }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-surface-border transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:ring-primary-500/60">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={realisation.image}
          alt={realisation.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-4 right-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-primary-800 shadow ring-1 ring-primary-500/20">
          {realisation.year}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-primary-700 uppercase">
          <Building2 className="h-3.5 w-3.5 text-accent-600" aria-hidden="true" />
          {realisation.sector}
        </p>
        <h3 className="mt-2 text-lg font-bold text-balance text-anthracite">{realisation.title}</h3>
        <p className="mt-1 text-xs font-medium text-anthracite-subtle">{realisation.client}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-anthracite-muted">{realisation.description}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {realisation.services.map((s) => (
            <span key={s} className="rounded-full bg-primary-50 px-2.5 py-1 text-xs font-semibold text-primary-800 ring-1 ring-primary-200">
              {s}
            </span>
          ))}
          <span className="ml-auto inline-flex items-center gap-1 text-xs text-anthracite-subtle">
            <CalendarRange className="h-3.5 w-3.5" aria-hidden="true" /> {realisation.year}
          </span>
        </div>
      </div>
    </article>
  );
}
