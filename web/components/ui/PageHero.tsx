import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  breadcrumb: { label: string; href?: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-900 via-primary-700 to-primary-500">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(26,205,1,0.18),transparent_48%),radial-gradient(ellipse_at_bottom_left,rgba(0,62,89,0.55),transparent_60%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <nav aria-label="Fil d’Ariane" className="flex flex-wrap items-center gap-1 text-sm text-primary-100">
          {breadcrumb.map((item, i) => (
            <span key={item.label} className="inline-flex items-center gap-1">
              {i > 0 ? <ChevronRight className="h-3.5 w-3.5 text-primary-200" aria-hidden="true" /> : null}
              {item.href ? (
                <Link href={item.href} className="hover:text-white hover:underline">
                  {item.label}
                </Link>
              ) : (
                <span aria-current="page" className="font-medium text-white">
                  {item.label}
                </span>
              )}
            </span>
          ))}
        </nav>
        <p className="mt-8 inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-primary-100 uppercase">
          <span className="h-2 w-2 rounded-full bg-accent-400" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-balance text-white sm:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-primary-100">{description}</p>
        ) : null}
        {children}
      </div>
    </section>
  );
}
