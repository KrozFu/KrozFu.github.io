import type { ReactNode } from 'react';
import { Breadcrumbs } from '@/components/ui/breadcrumbs';
import { PageHero } from '@/components/ui/page-hero';
import type { Crumb } from '@/lib/content';
import { type DesignedPath, designedPages } from '@/lib/designed-pages';
import { mkdocsSlug } from '@/lib/format';

interface SectionHeroProps {
  path: DesignedPath;
  description: ReactNode;
  /** Pages between the home page and this one */
  parents?: DesignedPath[];
  children?: ReactNode;
}

export function SectionHero({ path, description, parents = [], children }: SectionHeroProps) {
  const { title, background } = designedPages[path];
  const crumbs: Crumb[] = [
    { name: 'Inicio', url: '/' },
    ...parents.map((url) => ({ name: designedPages[url].title, url })),
  ];
  return (
    <PageHero
      background={background}
      title={title}
      titleId={mkdocsSlug(title)}
      description={description}
      before={
        <div className="mb-5">
          <Breadcrumbs items={crumbs} />
        </div>
      }
    >
      {children}
    </PageHero>
  );
}
