import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { getDictionary, type Locale } from '@/i18n';
import { cn } from '@/lib/cn';

export interface ButtonLinkProps {
  /** Language of the page */
  locale: Locale;
  href: string;
  children: string;
  variant?: 'primary' | 'secondary';
  className?: string;
}

const variants = {
  primary: 'border-lime bg-lime text-ink hover:border-white hover:bg-white',
  secondary: 'border-muted bg-ink/60 text-white hover:border-lime hover:text-lime',
};

/** External links open in another tab. */
export function ButtonLink({ locale, href, children, variant = 'primary', className }: ButtonLinkProps) {
  const classes = cn(
    'inline-flex min-h-11 items-center justify-center gap-2 rounded-md border px-5 py-2.5 font-semibold transition-colors',
    variants[variant],
    className,
  );
  if (href.startsWith('/')) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener" className={classes}>
      {children}
      <ArrowUpRight aria-hidden className="size-4" />
      <span className="sr-only">{getDictionary(locale).opensInNewTab}</span>
    </a>
  );
}
