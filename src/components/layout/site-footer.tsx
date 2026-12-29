import Link from 'next/link';
import { Isotype, Tagline } from '@/components/brand/logo';
import { getDictionary, type Locale } from '@/i18n';
import { sections } from '@/lib/site';
import { SocialLinks } from './social-links';

export function SiteFooter({ locale }: { locale: Locale }) {
  return (
    <footer className="mt-20 border-t border-line">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="flex items-center gap-4">
          <Isotype className="h-12" />
          <div>
            <Tagline className="text-[0.6875rem] sm:text-xs" />
            <p className="mt-2 text-sm text-muted">© 2026 KrozFu</p>
          </div>
        </div>
        <div className="flex flex-col gap-3 md:items-end">
          <nav aria-label={getDictionary(locale).footerNavigation}>
            <ul className="flex flex-wrap gap-6 text-sm">
              {sections.map(({ id, title, url }) => (
                <li key={id}>
                  <Link href={url} className="inline-block py-1 text-soft transition-colors hover:text-lime">
                    {title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <SocialLinks locale={locale} className="-ml-3 md:-mr-3 md:ml-0" />
        </div>
      </div>
    </footer>
  );
}
