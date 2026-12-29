'use client';

import { RootProvider } from 'fumadocs-ui/provider/next';
import { lazy, type ReactNode } from 'react';
import type { Dictionary, Locale } from '@/i18n';

const SearchDialog = lazy(() => import('@/components/search/search-dialog'));

interface ProvidersProps {
  locale: Locale;
  translations: Dictionary['search']['fumadocs'];
  children: ReactNode;
}

export function Providers({ locale, translations, children }: ProvidersProps) {
  return (
    <RootProvider theme={{ enabled: false }} search={{ SearchDialog }} i18n={{ locale, translations }}>
      {children}
    </RootProvider>
  );
}
