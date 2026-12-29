'use client';

import { AnchorProvider, TOCItem, type TOCItemType } from 'fumadocs-core/toc';

const indents: Record<number, string> = { 3: 'pl-6', 4: 'pl-9', 5: 'pl-12', 6: 'pl-12' };

/** Table of contents that marks the section on screen. */
export function Toc({ items }: { items: TOCItemType[] }) {
  return (
    <AnchorProvider toc={items} single>
      <ul className="border-l border-line text-sm">
        {items.map((item) => (
          <li key={item.url}>
            <TOCItem
              href={item.url}
              className={`-ml-px block border-l-2 border-transparent py-1 text-muted transition-colors hover:text-white data-[active=true]:border-lime data-[active=true]:text-white ${indents[item.depth] ?? 'pl-3'}`}
            >
              {item.title}
            </TOCItem>
          </li>
        ))}
      </ul>
    </AnchorProvider>
  );
}
