'use client';

import { useSearchParams } from 'next/navigation';
import { type ReactNode, startTransition, Suspense, useOptimistic, useRef } from 'react';
import { Prompt } from '@/components/brand/graphics';
import { cn } from '@/lib/cn';

export interface FilterOption {
  value: string;
  label: string;
  /** Class of the dot before the label */
  dot?: string;
}

export interface ExplorerItem {
  url: string;
  platform: string;
  difficulty: string;
  card: ReactNode;
}

interface ExplorerProps {
  items: ExplorerItem[];
  platforms: FilterOption[];
  difficulties: FilterOption[];
}

interface Filters {
  platform: string;
  difficulty: string;
}

const none: Filters = { platform: '', difficulty: '' };
const params = { platform: 'plataforma', difficulty: 'dificultad' } as const;

/** The filters live in the URL. The exported HTML holds the fallback: the whole list, which also works without JavaScript. */
export function WriteupExplorer(props: ExplorerProps) {
  return (
    <Suspense fallback={<ExplorerView {...props} filters={none} />}>
      <ExplorerFromUrl {...props} />
    </Suspense>
  );
}

function ExplorerFromUrl(props: ExplorerProps) {
  const search = useSearchParams();
  const read = (name: string, options: FilterOption[]) => {
    const value = search.get(name) ?? '';
    return options.some((option) => option.value === value) ? value : '';
  };
  // The router updates the search parameters in a transition: show the choice at once.
  const [filters, setFilters] = useOptimistic<Filters>({
    platform: read(params.platform, props.platforms),
    difficulty: read(params.difficulty, props.difficulties),
  });
  const change = (next: Filters) =>
    startTransition(() => {
      setFilters(next);
      window.history.replaceState(null, '', filterUrl(next));
    });
  return <ExplorerView {...props} filters={filters} onChange={change} />;
}

function filterUrl({ platform, difficulty }: Filters): string {
  const url = new URL(window.location.href);
  for (const [name, value] of [
    [params.platform, platform],
    [params.difficulty, difficulty],
  ] as const) {
    if (value) url.searchParams.set(name, value);
    else url.searchParams.delete(name);
  }
  return url.href;
}

function ExplorerView({
  items,
  platforms,
  difficulties,
  filters,
  onChange = () => {},
}: ExplorerProps & { filters: Filters; onChange?: (filters: Filters) => void }) {
  const { platform, difficulty } = filters;
  const status = useRef<HTMLParagraphElement>(null);
  const byPlatform = items.filter((item) => !platform || item.platform === platform);
  const byDifficulty = items.filter((item) => !difficulty || item.difficulty === difficulty);
  const shown = byPlatform.filter((item) => byDifficulty.includes(item));
  const filtered = Boolean(platform || difficulty);

  const clear = () => {
    onChange(none);
    // The button that was pressed disappears.
    status.current?.focus();
  };

  return (
    <div>
      <div className="flex flex-col gap-5 noscript:hidden lg:flex-row lg:gap-12">
        <FilterGroup
          legend="Plataforma"
          name={params.platform}
          value={platform}
          options={platforms}
          count={(value) => byDifficulty.filter((item) => !value || item.platform === value).length}
          onChange={(value) => onChange({ ...filters, platform: value })}
        />
        <FilterGroup
          legend="Dificultad"
          name={params.difficulty}
          value={difficulty}
          options={difficulties}
          count={(value) => byPlatform.filter((item) => !value || item.difficulty === value).length}
          onChange={(value) => onChange({ ...filters, difficulty: value })}
        />
      </div>

      <div className="mt-8 flex min-h-8 flex-wrap items-center gap-x-5 gap-y-1 text-sm">
        <p ref={status} role="status" tabIndex={-1} className="text-muted">
          {filtered
            ? `${shown.length} de ${items.length} writeups`
            : `${items.length} writeups, del más reciente al más antiguo`}
        </p>
        {filtered && shown.length > 0 && <ClearButton onClick={clear} />}
      </div>

      {shown.length > 0 ? (
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {shown.map(({ url, card }) => (
            <li key={url} className="grid">
              {card}
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4 rounded-lg border border-dashed border-line px-6 py-14 text-center">
          <Prompt>
            ls writeups <span className="text-muted">→ 0 resultados</span>
          </Prompt>
          <p className="mt-4 mb-6 text-soft">Todavía no tengo writeups con esa combinación de plataforma y dificultad.</p>
          <ClearButton onClick={clear} />
        </div>
      )}
    </div>
  );
}

function ClearButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="cursor-pointer rounded-sm py-1 text-sm font-medium text-lime underline decoration-lime-25 underline-offset-4 hover:decoration-lime"
    >
      Quitar filtros
    </button>
  );
}

interface FilterGroupProps {
  legend: string;
  name: string;
  value: string;
  options: FilterOption[];
  count: (value: string) => number;
  onChange: (value: string) => void;
}

function FilterGroup({ legend, name, value, options, count, onChange }: FilterGroupProps) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2.5 text-sm font-medium text-white">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {[{ value: '', label: 'Todas' }, ...options].map((option: FilterOption) => {
          const checked = option.value === value;
          return (
            <label
              key={option.value}
              className={cn(
                'relative flex min-h-10 cursor-pointer items-center gap-2 rounded-md border px-3.5 text-sm font-medium',
                'has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-lime',
                checked ? 'border-lime bg-lime text-ink' : 'border-line bg-surface text-soft hover:border-muted hover:text-white',
              )}
            >
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={checked}
                onChange={() => onChange(option.value)}
                className="absolute inset-0 cursor-pointer opacity-0"
              />
              {option.dot && <span aria-hidden className={cn('size-2 rounded-full', checked ? 'bg-ink' : option.dot)} />}
              {option.label}
              <span className={cn('font-mono text-xs', checked ? 'text-ink' : 'text-muted')}>{count(option.value)}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
