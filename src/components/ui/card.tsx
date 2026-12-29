import Link from 'next/link';
import type { ReactNode } from 'react';
import { getDictionary, type Locale } from '@/i18n';
import { defaultLocale } from '@/i18n/config';
import { cn } from '@/lib/cn';
import type { Entry } from '@/lib/content';
import { formatDate } from '@/lib/format';
import { sections } from '@/lib/site';
import { DifficultyBadge } from './difficulty-badge';

const base = 'relative rounded-lg border border-line bg-surface p-5';

/** A plain panel. */
export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn(base, className)}>{children}</div>;
}

export interface LinkCardProps {
  href: string;
  title: ReactNode;
  description?: ReactNode;
  /** Row above the title: platform, category, badge... */
  meta?: ReactNode;
  footer?: ReactNode;
  as?: 'h2' | 'h3' | 'h4';
  className?: string;
}

/** A panel that is one link: its whole area is clickable, and the accessible name is the title. */
export function LinkCard({ href, title, description, meta, footer, as: As = 'h3', className }: LinkCardProps) {
  return (
    <article
      className={cn(
        base,
        'group flex flex-col gap-2 transition-colors focus-within:border-lime hover:border-lime',
        className,
      )}
    >
      {meta && <div className="flex min-h-6 flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted">{meta}</div>}
      <As className="text-lg leading-snug font-semibold text-white">
        <Link href={href} className="after:absolute after:inset-0 after:rounded-lg">
          {title}
        </Link>
      </As>
      {description && <p className="text-sm leading-relaxed text-soft">{description}</p>}
      {footer && <div className="mt-auto pt-2 text-xs text-muted">{footer}</div>}
    </article>
  );
}

interface EntryCardProps {
  /** Language of the page */
  locale: Locale;
  entry: Entry;
  as?: LinkCardProps['as'];
  /** For lists that mix sections */
  showSection?: boolean;
  className?: string;
}

/** Card of a content page. On translated pages it names the language of the entry, and leaves out the Spanish description. */
export function EntryCard({ locale, entry, as, showSection, className }: EntryCardProps) {
  const { url, title, description, lang, platform, category, difficulty, difficultyRange, date } = entry;
  const translated = locale !== defaultLocale;
  const section = showSection && sections.find(({ id }) => id === entry.section)?.title;
  const context = [section, platform, category].filter(Boolean).join(' / ');
  return (
    <LinkCard
      href={url}
      title={lang === locale ? title : <span lang={lang}>{title}</span>}
      description={translated ? undefined : description}
      as={as}
      className={className}
      meta={
        (context || difficulty) && (
          <>
            {context && <span>{context}</span>}
            {difficulty && <DifficultyBadge locale={locale} difficulty={difficulty} range={difficultyRange} className="ml-auto" />}
          </>
        )
      }
      footer={
        <div className="flex items-center justify-between gap-3">
          <time dateTime={date}>{formatDate(date, locale)}</time>
          {translated && <span className="font-medium text-soft">{getDictionary(locale).languageNames[lang]}</span>}
        </div>
      }
    />
  );
}
