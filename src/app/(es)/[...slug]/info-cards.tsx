import type { ReactNode } from 'react';
import { Card } from '@/components/ui/card';
import { DifficultyBadge } from '@/components/ui/difficulty-badge';
import { InlineMarkdown } from '@/components/ui/inline-markdown';
import { SectionLabel } from '@/components/ui/section-heading';
import type { ContentPage } from '@/lib/source';

/** Info and tools cards, built from the frontmatter. */
export function InfoCards({ data }: { data: ContentPage['data'] }) {
  const { platform, category, os, difficulty, difficultyRange, facts, tools } = data;

  const rows: [label: string, value: ReactNode][] = [];
  if (platform) rows.push(['Plataforma', <InlineMarkdown key="platform">{platform}</InlineMarkdown>]);
  if (category) rows.push(['Categoría', <InlineMarkdown key="category">{category}</InlineMarkdown>]);
  if (os) rows.push(['Sistema operativo', <InlineMarkdown key="os">{os}</InlineMarkdown>]);
  if (difficulty) {
    rows.push(['Dificultad', <DifficultyBadge key="difficulty" locale="es" difficulty={difficulty} range={difficultyRange} />]);
  }
  for (const { label, value } of facts) rows.push([label, <InlineMarkdown key={label}>{value}</InlineMarkdown>]);

  if (rows.length === 0 && tools.length === 0) return null;

  return (
    <div className="mb-10 grid gap-4 sm:grid-cols-[repeat(auto-fit,minmax(18rem,1fr))]">
      {rows.length > 0 && (
        <Card>
          <SectionLabel>Información</SectionLabel>
          <dl className="mt-3 divide-y divide-line text-sm">
            {rows.map(([label, value], index) => (
              <div key={index} className="flex items-baseline justify-between gap-4 py-2">
                <dt className="shrink-0 text-muted">{label}</dt>
                <dd className="min-w-0 text-right break-words text-soft">{value}</dd>
              </div>
            ))}
          </dl>
        </Card>
      )}
      {tools.length > 0 && (
        <Card>
          <SectionLabel>Herramientas</SectionLabel>
          <ul className="mt-3 flex flex-col gap-2 text-sm text-soft">
            {tools.map((tool, index) => (
              <li key={index} className="flex gap-2.5">
                <span aria-hidden className="mt-2 size-1.5 shrink-0 bg-lime" />
                <span className="min-w-0 break-words">
                  <InlineMarkdown>{tool}</InlineMarkdown>
                </span>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}
