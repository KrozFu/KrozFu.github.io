import Link from 'next/link';
import { SectionHeading } from '@/components/ui/section-heading';
import type { Dictionary } from '@/i18n';
import { getEntries } from '@/lib/content';
import { designedPages } from '@/lib/designed-pages';
import { formatCount } from '@/lib/format';

const doors = [
  { section: 'courses', path: '/courses/' },
  { section: 'articles', path: '/articles/' },
  { section: 'writeups', path: '/writeups/' },
] as const;

/** The ways into the three sections, with their backgrounds. */
export function Explore({ t }: { t: Dictionary['homePage']['explore'] }) {
  return (
    <section className="mx-auto max-w-[90rem] px-4 pt-20 sm:px-6 lg:px-8 lg:pt-28">
      <SectionHeading description={t.note}>{t.title}</SectionHeading>
      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {doors.map(({ section, path }) => {
          const { title, background } = designedPages[path];
          return (
            <li
              key={path}
              className="group relative isolate flex min-h-64 flex-col justify-end overflow-hidden rounded-lg border border-line p-6 transition-colors focus-within:border-lime hover:border-lime md:min-h-96"
            >
              <img
                src={`/brand/backgrounds/${background}-1280.webp`}
                alt=""
                width={1280}
                height={720}
                loading="lazy"
                className="absolute inset-0 -z-20 size-full object-cover object-[82%_50%] transition-transform duration-500 group-hover:scale-103"
              />
              <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-ink from-25% via-ink/60 via-55% to-transparent" />
              <h3 className="text-2xl font-semibold text-white">
                <Link href={path} className="after:absolute after:inset-0 after:rounded-lg">
                  {title}
                </Link>
              </h3>
              <p className="mt-2 leading-relaxed text-soft">{t[section]}</p>
              <p className="mt-3 font-mono text-xs text-lime">
                {formatCount(getEntries({ section }).length, t.post, t.posts)}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
