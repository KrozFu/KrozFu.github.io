import Link from 'next/link';
import { Isotype, Wordmark } from '@/components/brand/logo';
import { SearchButton } from '@/components/search/search-button';
import { getDictionary, type Locale } from '@/i18n';
import { homePaths } from '@/i18n/config';
import { LanguageSwitch } from './language-switch';
import { MobileMenu } from './mobile-menu';
import { NavLinks } from './nav-links';
import { SocialLinks } from './social-links';

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink">
      <div className="mx-auto flex h-16 max-w-[90rem] items-center gap-2 px-4 sm:gap-3 sm:px-6 lg:px-8">
        <Link
          href={homePaths[locale]}
          aria-label={`KrozFu, ${t.home}`}
          className="mr-auto flex shrink-0 items-center gap-3 rounded-sm"
        >
          <Isotype className="h-9" />
          <Wordmark className="h-6 max-[22rem]:hidden" alt="" />
        </Link>
        <nav aria-label={t.mainNavigation} className="mr-4 hidden md:block">
          <NavLinks className="flex gap-7" linkClassName="inline-flex h-16 items-center pt-0.5" />
        </nav>
        <LanguageSwitch locale={locale} label={t.language} />
        <SearchButton label={t.search.label} short={t.search.short} />
        <MobileMenu labels={{ open: t.openMenu, close: t.closeMenu, navigation: t.mainNavigation }}>
          <SocialLinks locale={locale} className="mt-3 -ml-3" />
        </MobileMenu>
      </div>
    </header>
  );
}
