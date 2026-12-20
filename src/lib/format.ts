const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix an absolute site path with the deploy base (GitHub Pages sub-path). */
export function withBase(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

const tz = 'Europe/Paris';

export const jour = (d: Date) =>
  new Intl.DateTimeFormat('fr-FR', { day: 'numeric', timeZone: tz }).format(d);
export const mois = (d: Date) =>
  new Intl.DateTimeFormat('fr-FR', { month: 'short', timeZone: tz }).format(d).replace('.', '');
export const dateLongue = (d: Date) =>
  new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: tz,
  }).format(d);
export const isoJour = (d: Date) => d.toISOString().slice(0, 10);

/** Turn "06 12 34 56 78" into a tel: URI. */
export const telHref = (t: string) => `tel:${t.replace(/[^\d+]/g, '')}`;
