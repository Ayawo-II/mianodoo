export function cn(...inputs: Array<string | false | null | undefined>): string {
  return inputs.filter(Boolean).join(' ');
}

export function formatDateFr(isoDate: string): string {
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(isoDate + 'T00:00:00'));
}

export function whatsappLink(message?: string): string {
  const base = 'https://wa.me/22879571111';
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
