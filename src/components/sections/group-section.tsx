import type { ReactNode } from 'react';

interface GroupSectionProps {
  title: string;
  /** Under the title: how many pages, for example */
  aside?: ReactNode;
  children: ReactNode;
}

/** A group of an index page: its name on the left, its pages on the right. */
export function GroupSection({ title, aside, children }: GroupSectionProps) {
  return (
    <section className="grid gap-x-12 gap-y-6 lg:grid-cols-[18rem_minmax(0,1fr)]">
      <div className="lg:sticky lg:top-24 lg:self-start lg:pt-6">
        <h2 className="border-l-4 border-lime pl-4 text-2xl leading-tight font-semibold text-balance text-white">{title}</h2>
        {aside && <p className="mt-2 pl-5 text-sm text-muted">{aside}</p>}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

/** Width and spacing of the groups of an index page. */
export function GroupList({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex max-w-[90rem] flex-col gap-16 px-4 pt-14 sm:px-6 lg:gap-20 lg:px-8 lg:pt-20">{children}</div>
  );
}
