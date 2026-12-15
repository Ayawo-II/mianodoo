'use client';

import { useMemo, useState } from 'react';
import { Search, SearchX } from 'lucide-react';
import type { Actualite } from '@/types';
import { ActualiteCard } from '@/components/ui/ActualiteCard';
import { cn } from '@/lib/utils';

export function ActualitesExplorer({
  items,
  categories,
}: {
  items: Actualite[];
  categories: string[];
}) {
  const [category, setCategory] = useState('Toutes');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((a) => {
      const okCat = category === 'Toutes' || a.category === category;
      const okQuery =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q);
      return okCat && okQuery;
    });
  }, [items, category, query]);

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer par catégorie">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={cn(
                'rounded-full px-4 py-2 text-sm font-semibold ring-1 transition',
                category === c
                  ? 'bg-primary-700 text-white ring-primary-700'
                  : 'bg-white text-slate-700 ring-slate-300 hover:bg-primary-50 hover:text-primary-800 hover:ring-primary-300',
              )}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="relative block w-full max-w-sm">
          <span className="sr-only">Rechercher un article</span>
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher dans les actualités…"
            className="w-full rounded-full bg-white py-2.5 pr-4 pl-11 text-sm shadow-sm ring-1 ring-slate-300 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-600"
          />
        </label>
      </div>

      <p className="mt-6 text-sm text-slate-500" aria-live="polite">
        {filtered.length} article{filtered.length > 1 ? 's' : ''} trouvé{filtered.length > 1 ? 's' : ''}
        {category !== 'Toutes' ? ` dans « ${category} »` : ''}
        {query.trim() ? ` pour « ${query.trim()} »` : ''}.
      </p>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl bg-slate-50 px-6 py-16 text-center ring-1 ring-slate-200">
          <SearchX className="mx-auto h-10 w-10 text-slate-400" aria-hidden="true" />
          <h2 className="mt-4 text-lg font-bold text-slate-900">Aucun article trouvé</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
            Essayez un autre mot-clé ou réinitialisez les filtres.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('Toutes');
              setQuery('');
            }}
            className="mt-5 rounded-full bg-primary-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-800"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((a) => (
            <ActualiteCard key={a.slug} actualite={a} />
          ))}
        </div>
      )}
    </div>
  );
}
