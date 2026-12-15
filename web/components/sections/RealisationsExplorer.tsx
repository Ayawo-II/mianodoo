'use client';

import { useMemo, useState } from 'react';
import { Search, SearchX } from 'lucide-react';
import type { Realisation } from '@/types';
import { RealisationCard } from '@/components/ui/RealisationCard';
import { cn } from '@/lib/utils';

export function RealisationsExplorer({
  items,
  secteurs,
}: {
  items: Realisation[];
  secteurs: string[];
}) {
  const [sector, setSector] = useState('Tous les secteurs');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((r) => {
      const okSector = sector === 'Tous les secteurs' || r.sector === sector;
      const okQuery =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.services.some((s) => s.toLowerCase().includes(q));
      return okSector && okQuery;
    });
  }, [items, sector, query]);

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer par secteur">
          {secteurs.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSector(s)}
              aria-pressed={sector === s}
              className={cn(
                'rounded-full px-4 py-2 text-sm font-semibold ring-1 transition',
                sector === s
                  ? 'bg-primary-700 text-white ring-primary-700'
                  : 'bg-white text-slate-700 ring-slate-300 hover:bg-primary-50 hover:text-primary-800 hover:ring-primary-300',
              )}
            >
              {s}
            </button>
          ))}
        </div>
        <label className="relative block w-full max-w-sm">
          <span className="sr-only">Rechercher une réalisation</span>
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher une mission, un service…"
            className="w-full rounded-full bg-white py-2.5 pr-4 pl-11 text-sm shadow-sm ring-1 ring-slate-300 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-600"
          />
        </label>
      </div>

      <p className="mt-6 text-sm text-slate-500" aria-live="polite">
        {filtered.length} réalisation{filtered.length > 1 ? 's' : ''} affichée{filtered.length > 1 ? 's' : ''}
        {sector !== 'Tous les secteurs' ? ` — ${sector}` : ''}.
      </p>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl bg-slate-50 px-6 py-16 text-center ring-1 ring-slate-200">
          <SearchX className="mx-auto h-10 w-10 text-slate-400" aria-hidden="true" />
          <h2 className="mt-4 text-lg font-bold text-slate-900">Aucune réalisation trouvée</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
            Modifiez votre recherche ou changez de secteur.
          </p>
          <button
            type="button"
            onClick={() => {
              setSector('Tous les secteurs');
              setQuery('');
            }}
            className="mt-5 rounded-full bg-primary-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-800"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((r) => (
            <RealisationCard key={r.id} realisation={r} />
          ))}
        </div>
      )}

      <p className="mt-8 rounded-xl bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-800 ring-1 ring-amber-200">
        Données de démonstration : les clients sont anonymisés et les missions illustrent le type
        d’interventions du cabinet. Les références réelles seront publiées avec l’accord des clients.
      </p>
    </div>
  );
}
