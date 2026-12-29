import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { getDictionary, type Locale } from '@/i18n';
import { mono, sans } from '@/lib/fonts';
import { site } from '@/lib/site';
import { brandColors } from '@/styles/brand.generated';
import { Providers } from './providers';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';
import '@/app/global.css';

/** Defaults of every page. Each language has its own root layout, so that <html lang> is right in the exported file. */
export function rootMetadata(locale: Locale): Metadata {
  return {
    metadataBase: new URL(site.url),
    title: { default: site.name, template: `%s | ${site.name}` },
    description: getDictionary(locale).meta.description,
    authors: [{ name: site.name, url: site.url }],
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: '48x48' },
        { url: '/brand/favicon/favicon.svg', type: 'image/svg+xml' },
      ],
      apple: '/brand/favicon/apple-touch-icon.png',
    },
  };
}

export const rootViewport: Viewport = {
  themeColor: brandColors.ink,
  colorScheme: 'dark',
};

/** The whole document: <html>, header and footer. */
export function RootDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  const t = getDictionary(locale);
  return (
    <html lang={locale} className={`dark ${sans.variable} ${mono.variable}`}>
      <body>
        <a
          href="#contenido"
          className="sr-only z-60 rounded-md bg-lime px-4 py-2 font-medium text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {t.skipToContent}
        </a>
        <Providers locale={locale} translations={t.search.fumadocs}>
          <SiteHeader locale={locale} />
          <main id="contenido" tabIndex={-1} className="flex-1">
            {children}
          </main>
          <SiteFooter locale={locale} />
        </Providers>
      </body>
    </html>
  );
}
