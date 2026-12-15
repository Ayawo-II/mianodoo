import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CalendarDays, User } from 'lucide-react';
import {
  actualites,
  getActualiteBySlug,
  getRelatedActualites,
} from '@/data/actualites';
import { PageHero } from '@/components/ui/PageHero';
import { ActualiteCard } from '@/components/ui/ActualiteCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CtaBanner } from '@/components/ui/CtaBanner';
import { ButtonLink } from '@/components/ui/Button';
import { formatDateFr } from '@/lib/utils';

export function generateStaticParams() {
  return actualites.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getActualiteBySlug(slug);
  if (!article) return { title: 'Article introuvable' };
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: 'article',
      publishedTime: article.date,
      authors: [article.author],
    },
  };
}

function renderContent(content: string) {
  const blocks = content.split('\n\n');
  return blocks.map((block, i) => {
    const trimmed = block.trim();
    if (trimmed.startsWith('## ')) {
      return (
        <h2 key={i} className="mt-10 text-2xl font-bold tracking-tight text-slate-900">
          {trimmed.replace(/^##\s*/, '').replace(/\*\*(.+?)\*\*/g, '$1')}
        </h2>
      );
    }
    if (trimmed.startsWith('> ')) {
      return (
        <blockquote
          key={i}
          className="rounded-r-2xl border-l-4 border-primary-600 bg-primary-50 px-6 py-4 text-slate-700 italic"
        >
          {trimmed.replace(/^>\s*/, '').replace(/\*\*(.+?)\*\*/g, '$1')}
        </blockquote>
      );
    }
    const lines = trimmed.split('\n');
    if (lines.every((l) => l.trim().startsWith('- '))) {
      return (
        <ul key={i} className="space-y-2">
          {lines.map((line, j) => (
            <li key={j} className="flex gap-2.5 text-slate-700">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-600" aria-hidden="true" />
              <span>{line.trim().replace(/^-+\s*/, '').replace(/\*\*(.+?)\*\*/g, '$1')}</span>
            </li>
          ))}
        </ul>
      );
    }
    return (
      <p key={i} className="leading-relaxed text-slate-700">
        {trimmed.replace(/\*\*(.+?)\*\*/g, '$1')}
      </p>
    );
  });
}

export default async function ActualitePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getActualiteBySlug(slug);
  if (!article) notFound();

  const related = getRelatedActualites(slug, 3);

  return (
    <>
      <PageHero
        eyebrow={article.category}
        title={article.title}
        description={article.excerpt}
        breadcrumb={[
          { label: 'Accueil', href: '/' },
          { label: 'Actualités', href: '/actualites' },
          { label: article.category },
        ]}
      >
        <p className="mt-6 inline-flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-primary-100">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="h-4 w-4" aria-hidden="true" /> {formatDateFr(article.date)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <User className="h-4 w-4" aria-hidden="true" /> {article.author}
          </span>
        </p>
      </PageHero>

      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <Link
            href="/actualites"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700 hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Toutes les actualités
          </Link>

          <figure className="mt-8 overflow-hidden rounded-3xl shadow-lg">
            <Image
              src={article.image}
              alt={article.title}
              width={1400}
              height={800}
              priority
              className="aspect-[16/9] w-full object-cover"
            />
          </figure>
          <p className="mt-3 text-xs text-slate-400">Image d’illustration — contenu de démonstration.</p>

          <article className="mt-10 space-y-5">{renderContent(article.content)}</article>

          <div className="mt-14 flex flex-col items-start justify-between gap-4 rounded-2xl bg-primary-900 p-7 text-white sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold">Ce sujet concerne votre organisation ?</h2>
              <p className="mt-1 text-sm text-primary-100">
                Échangez avec le pôle {article.category.toLowerCase()} pour un avis adapté à votre contexte.
              </p>
            </div>
            <ButtonLink href="/contact" variant="secondary" className="shrink-0">
              Nous contacter <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Continuer" title="Articles similaires" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((a) => (
              <ActualiteCard key={a.slug} actualite={a} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <ButtonLink href="/actualites" variant="outline" size="lg">
              Voir toutes les actualités <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
