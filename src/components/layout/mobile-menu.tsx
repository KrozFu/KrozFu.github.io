'use client';

import { Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { NavLinks } from './nav-links';

interface MobileMenuProps {
  labels: { open: string; close: string; navigation: string };
  /** Under the links */
  children: ReactNode;
}

export function MobileMenu({ labels, children }: MobileMenuProps) {
  const pathname = usePathname();
  // The menu is open for the page it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpenOn(null);
      button.current?.focus();
    };
    const onOutside = (event: Event) => {
      if (!root.current?.contains(event.target as Node)) setOpenOn(null);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onOutside);
    document.addEventListener('focusin', onOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onOutside);
      document.removeEventListener('focusin', onOutside);
    };
  }, [open]);

  return (
    <div ref={root} className="md:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? labels.close : labels.open}
        onClick={() => setOpenOn(open ? null : pathname)}
        className="flex size-10 cursor-pointer items-center justify-center rounded-md border border-line text-white"
      >
        {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
      </button>
      <nav
        id="mobile-menu"
        hidden={!open}
        aria-label={labels.navigation}
        className="absolute inset-x-0 top-full border-b border-line bg-ink px-4 pt-2 pb-4"
        onClick={(event) => {
          if ((event.target as Element).closest('a')) setOpenOn(null);
        }}
      >
        <NavLinks className="flex flex-col items-start" linkClassName="my-1 inline-block py-2 text-lg" />
        {children}
      </nav>
    </div>
  );
}
