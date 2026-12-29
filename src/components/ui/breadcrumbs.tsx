import Link from 'next/link';
import type { Crumb } from '@/lib/content';

/** The last item is the parent of the page: the page title is its H1. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Ruta de navegación">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
        {items.map(({ name, url }, index) => (
          <li key={`${index}-${name}`} className="flex items-center gap-2">
            {index > 0 && <span aria-hidden>/</span>}
            {url ? (
              <Link href={url} className="transition-colors hover:text-lime">
                {name}
              </Link>
            ) : (
              <span>{name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
