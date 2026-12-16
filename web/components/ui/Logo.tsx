import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export function Logo({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  return (
    <Link
      href="/"
      className={cn(
        'group inline-flex items-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500',
        tone === 'light' && 'bg-white px-3.5 py-2 shadow-sm',
      )}
      aria-label="MIANODOO CONSULTING SARL — Accueil"
    >
      <Image
        src="/images/logo.png"
        alt="MIANODOO CONSULTING SARL"
        width={479}
        height={223}
        priority
        className="h-12 w-auto object-contain"
      />
    </Link>
  );
}
