import Link from 'next/link';
import type { ReactNode } from 'react';
import { DifficultyBadge } from '@/components/ui/difficulty-badge';
import type { Entry } from '@/lib/content';
import { entryNotes } from '@/lib/entry-notes';
import { formatDate } from '@/lib/format';

export function EntryRows({ children }: { children: ReactNode }) {
  return <ul className="divide-y divide-line border-y border-line">{children}</ul>;
}

interface EntryRowProps {
  entry: Entry;
  as?: 'h3' | 'h4';
  /** Text above the title, like "Sesión 01" */
  marker?: string;
  /** Leave out the category where the heading of the group already says it */
  hideCategory?: boolean;
}

/** One page of a list: the whole row is clickable, and the accessible name is the title. */
export function EntryRow({ entry, as: As = 'h3', marker, hideCategory }: EntryRowProps) {
  const { url, title, description, category, os, difficulty, difficultyRange, date } = entry;
  const details = [!hideCategory && category, os, entryNotes[url]].filter(Boolean).join(' · ');
  return (
    <li>
      <article className="group relative flex flex-col gap-x-8 gap-y-3 py-6 sm:flex-row sm:justify-between">
        <span
          aria-hidden
          className="absolute inset-y-0 -left-4 w-0.5 bg-lime opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100"
        />
        <div className="min-w-0">
          {marker && <p className="mb-1 font-mono text-xs text-muted">{marker}</p>}
          <As className="text-lg leading-snug font-semibold text-white transition-colors group-hover:text-lime sm:text-xl">
            <Link href={url} className="after:absolute after:inset-0">
              {title}
            </Link>
          </As>
          {details && <p className="mt-1.5 font-mono text-xs leading-relaxed text-muted">{details}</p>}
          <p className="mt-2 max-w-2xl leading-relaxed text-soft">{description}</p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-3 text-sm text-muted sm:flex-col sm:items-end">
          {difficulty && <DifficultyBadge locale="es" difficulty={difficulty} range={difficultyRange} />}
          <time dateTime={date}>{formatDate(date, 'es')}</time>
        </div>
      </article>
    </li>
  );
}
