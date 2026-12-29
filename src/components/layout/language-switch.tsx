'use client';

import { usePathname } from 'next/navigation';
import { Fragment } from 'react';
import { getTranslations, locales, type Locale } from '@/i18n/config';
import { cn } from '@/lib/cn';

/** Each language says its own name. */
const names: Record<Locale, string> = { es: 'Español', en: 'English' };

/** Links to the same page in the other languages. Shows nothing on pages that are not translated. */
export function LanguageSwitch({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  const translations = getTranslations(pathname.endsWith('/') ? pathname : `${pathname}/`);
  if (!translations) return null;

  return (
    <nav aria-label={label} className="flex items-center text-sm font-medium">
      {locales.map((target, index) => (
        <Fragment key={target}>
          {index > 0 && (
            <span aria-hidden className="text-muted">
              |
            </span>
          )}
          {/* A plain link: the languages have different root layouts, so the browser has to load the page anyway. */}
          <a
            href={translations[target]}
            hrefLang={target}
            lang={target}
            aria-current={target === locale ? 'page' : undefined}
            className={cn(
              'flex h-10 min-w-9 items-center justify-center rounded-sm px-1.5 underline-offset-6 transition-colors',
              target === locale ? 'text-white underline decoration-lime decoration-2' : 'text-muted hover:text-white',
            )}
          >
            <span className="uppercase">{target}</span>
            <span className="sr-only"> {names[target]}</span>
          </a>
        </Fragment>
      ))}
    </nav>
  );
}
