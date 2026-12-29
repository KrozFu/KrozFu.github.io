'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/cn';
import { sections } from '@/lib/site';

export function NavLinks({ className, linkClassName }: { className?: string; linkClassName?: string }) {
  const pathname = usePathname();

  return (
    <ul className={className}>
      {sections.map(({ id, title, url }) => {
        const active = `${pathname}/`.startsWith(url);
        return (
          <li key={id}>
            <Link
              href={url}
              aria-current={active ? (pathname === url ? 'page' : 'true') : undefined}
              className={cn(
                'border-b-2 font-medium transition-colors',
                active ? 'border-lime text-white' : 'border-transparent text-soft hover:text-white',
                linkClassName,
              )}
            >
              {title}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
