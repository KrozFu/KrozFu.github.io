import type { Locale } from '@/i18n/config';

const dateOptions = { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' } as const;
const dateFormats: Record<Locale, Intl.DateTimeFormat> = {
  es: new Intl.DateTimeFormat('es', dateOptions),
  en: new Intl.DateTimeFormat('en-US', dateOptions),
};

/** '2026-03-09' -> '9 de marzo de 2026', or 'March 9, 2026' in English */
export function formatDate(date: string, locale: Locale): string {
  return dateFormats[locale].format(new Date(`${date}T00:00:00Z`));
}

/** Drops the inline markdown of a frontmatter value. */
export function plainText(markdown: string): string {
  return markdown
    .replace(/\[([^\]]*)\]\([^)\s]+\)/g, '$1')
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/`+(.+?)`+/g, '$1');
}

/** The heading id that MkDocs generated, so old links to a title keep working. */
export function mkdocsSlug(text: string): string {
  return text
    .normalize('NFKD')
    .replace(/[^\x00-\x7f]/g, '')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .toLowerCase()
    .replace(/[-\s]+/g, '-');
}

/** 'a, b y c' */
export function formatList(items: string[]): string {
  return new Intl.ListFormat('es', { type: 'conjunction' }).format(items);
}

export function formatCount(count: number, singular: string, plural: string): string {
  return `${count} ${count === 1 ? singular : plural}`;
}
