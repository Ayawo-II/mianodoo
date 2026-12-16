import { cn } from '@/lib/utils';

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  tone = 'dark',
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
}) {
  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
      )}
    >
      <p
        className={cn(
          'inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] uppercase',
          tone === 'dark' ? 'text-primary-700' : 'text-primary-100',
        )}
      >
        <span
          className={cn('h-2 w-2 rounded-full', tone === 'dark' ? 'bg-accent-500' : 'bg-accent-400')}
          aria-hidden="true"
        />
        {eyebrow}
      </p>
      <h2
        className={cn(
          'mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl',
          tone === 'dark' ? 'text-anthracite' : 'text-white',
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            'mt-4 text-base leading-relaxed sm:text-lg',
            tone === 'dark' ? 'text-anthracite-muted' : 'text-primary-100',
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
