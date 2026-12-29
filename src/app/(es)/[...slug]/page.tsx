import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { SectionNav } from '@/components/layout/section-nav';
import { Toc } from '@/components/layout/toc';
import { getMDXComponents } from '@/components/mdx';
import { Breadcrumbs } from '@/components/ui/breadcrumbs';
import { DifficultyBadge } from '@/components/ui/difficulty-badge';
import { InlineMarkdown } from '@/components/ui/inline-markdown';
import { cn } from '@/lib/cn';
import { getBreadcrumbs, getFolder, getNeighbours, getSection } from '@/lib/content';
import { formatDate, mkdocsSlug } from '@/lib/format';
import { contentImage, pageMetadata } from '@/lib/metadata';
import { publicUrl, source } from '@/lib/source';
import { InfoCards } from './info-cards';

interface Props {
  params: Promise<{ slug: string[] }>;
}

/** Pages whose title changed in the migration: links to the old title keep working. */
const legacyTitleIds: Record<string, string> = {
  '/courses/operating-systems/session-01': 'comandos-basicos-de-linux',
  '/courses/operating-systems/session-02': 'comandos-basicos-de-linux',
};

export const dynamicParams = false;

export function generateStaticParams() {
  return source.getPages().map((page) => ({ slug: page.slugs }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = source.getPage((await params).slug);
  if (!page) notFound();
  return pageMetadata({
    title: page.data.title,
    description: page.data.description,
    path: publicUrl(page.url),
    image: contentImage(page.slugs),
    publishedTime: page.data.date,
  });
}

export default async function ContentPage({ params }: Props) {
  const page = source.getPage((await params).slug);
  if (!page) notFound();

  const { body: Body, toc } = await page.data.load();
  const { title, lang, date, difficulty, difficultyRange, kind, topics } = page.data;
  const section = getSection(page.slugs);
  const tree = getFolder(section.id)?.children ?? [];
  const { previous, next } = getNeighbours(page);

  return (
    <article>
      <header className="relative isolate overflow-hidden">
        <img
          src={`/brand/backgrounds/${kind === 'writeup' ? 'article-enamel' : 'article-cables'}-1280.webp`}
          alt=""
          width={1280}
          height={720}
          className="absolute inset-0 -z-20 size-full object-cover opacity-50"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-b from-ink/60 to-ink" />
        <div className="mx-auto max-w-[90rem] px-4 pt-10 pb-10 sm:px-6 lg:px-8 lg:pt-14">
          <Breadcrumbs items={getBreadcrumbs(page.url)} />
          <h1
            lang={lang}
            id={legacyTitleIds[page.url] ?? mkdocsSlug(title)}
            className="mt-4 max-w-4xl text-3xl leading-tight font-bold text-balance break-words text-white sm:text-4xl lg:text-5xl"
          >
            {title}
          </h1>
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
            <time dateTime={date}>{formatDate(date, 'es')}</time>
            {difficulty && <DifficultyBadge locale="es" difficulty={difficulty} range={difficultyRange} />}
          </div>
          {topics.length > 0 && (
            <ul aria-label="Temas" className="mt-5 flex flex-wrap gap-2">
              {topics.map((topic) => (
                <li key={topic} className="rounded-md border border-line bg-surface px-2.5 py-1 text-xs text-soft">
                  <InlineMarkdown>{topic}</InlineMarkdown>
                </li>
              ))}
            </ul>
          )}
        </div>
      </header>

      <div className="mx-auto grid max-w-[90rem] gap-x-10 px-4 sm:px-6 lg:grid-cols-[15rem_minmax(0,1fr)] lg:px-8 xl:grid-cols-[15rem_minmax(0,1fr)_14rem]">
        <aside className="hidden lg:block">
          <nav aria-label={section.title} className="sticky top-16 max-h-[calc(100dvh-4rem)] overflow-y-auto py-6 pr-2">
            <PanelTitle>
              <Link href={section.url} className="hover:text-lime">
                {section.title}
              </Link>
            </PanelTitle>
            <SectionNav nodes={tree} currentUrl={page.url} />
          </nav>
        </aside>

        <div className="mx-auto w-full max-w-3xl min-w-0 pt-6">
          <div className="mb-8 flex flex-col gap-2 xl:hidden">
            <Disclosure title={`Más en ${section.title}`} className="lg:hidden">
              <nav aria-label={section.title}>
                <SectionNav nodes={tree} currentUrl={page.url} />
              </nav>
            </Disclosure>
            {toc.length > 0 && (
              <Disclosure title="En esta página">
                <nav aria-label="En esta página">
                  <Toc items={toc} />
                </nav>
              </Disclosure>
            )}
          </div>

          <InfoCards data={page.data} />
          <div className="prose" data-article-body="" lang={lang}>
            <Body components={getMDXComponents()} />
          </div>

          {(previous || next) && (
            <nav aria-label="Anterior y siguiente" className="mt-16 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
              {previous && (
                <NeighbourLink href={previous.url} label="Anterior" icon={<ArrowLeft aria-hidden className="size-4" />}>
                  {previous.name}
                </NeighbourLink>
              )}
              {next && (
                <NeighbourLink
                  href={next.url}
                  label="Siguiente"
                  icon={<ArrowRight aria-hidden className="size-4" />}
                  className="sm:col-start-2 sm:items-end sm:text-right [&>span:first-child]:sm:flex-row-reverse"
                >
                  {next.name}
                </NeighbourLink>
              )}
            </nav>
          )}
        </div>

        {toc.length > 0 && (
          <aside className="hidden xl:block">
            <nav
              aria-label="En esta página"
              className="sticky top-16 max-h-[calc(100dvh-4rem)] overflow-y-auto py-6 pr-2"
            >
              <PanelTitle>En esta página</PanelTitle>
              <Toc items={toc} />
            </nav>
          </aside>
        )}
      </div>
    </article>
  );
}

function PanelTitle({ children }: { children: ReactNode }) {
  return <p className="mb-3 text-xs font-semibold tracking-label text-white uppercase">{children}</p>;
}

function Disclosure({ title, className, children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <details className={cn('rounded-lg border border-line bg-surface', className)}>
      <summary className="flex items-center justify-between gap-2 px-4 py-3 text-sm font-medium text-white">
        {title}
        <ChevronDown aria-hidden className="size-4 text-muted transition-transform [details[open]>summary>&]:rotate-180" />
      </summary>
      <div className="border-t border-line px-4 py-3">{children}</div>
    </details>
  );
}

interface NeighbourLinkProps {
  href: string;
  label: string;
  icon: ReactNode;
  className?: string;
  children: ReactNode;
}

function NeighbourLink({ href, label, icon, className, children }: NeighbourLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        'flex flex-col gap-1 rounded-lg border border-line bg-surface p-4 transition-colors hover:border-lime',
        className,
      )}
    >
      <span className="flex items-center gap-1.5 text-xs text-muted">
        {icon}
        {label}
      </span>
      <span className="font-medium text-white">{children}</span>
    </Link>
  );
}
