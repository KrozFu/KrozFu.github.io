'use client';

import { useSearchContext } from 'fumadocs-ui/contexts/search';
import { Search } from 'lucide-react';

export function SearchButton({ label, short }: { label: string; short: string }) {
  const { setOpenSearch } = useSearchContext();

  return (
    <button
      type="button"
      onClick={() => setOpenSearch(true)}
      aria-label={label}
      aria-keyshortcuts="Control+K Meta+K"
      className="flex size-10 cursor-pointer items-center justify-center gap-2 rounded-md border border-line text-muted transition-colors hover:border-muted hover:text-white lg:w-52 lg:justify-start lg:px-3"
    >
      <Search aria-hidden className="size-4 shrink-0" />
      <span className="hidden text-sm lg:inline">{short}</span>
      <kbd aria-hidden className="ml-auto hidden font-mono text-xs lg:inline">Ctrl K</kbd>
    </button>
  );
}
