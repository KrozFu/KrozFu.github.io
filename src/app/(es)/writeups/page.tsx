import { SectionHero } from '@/components/sections/section-hero';
import { type FilterOption, WriteupExplorer } from '@/components/sections/writeup-explorer';
import { EntryCard, LinkCard } from '@/components/ui/card';
import { SectionHeading } from '@/components/ui/section-heading';
import { difficultyName } from '@/i18n';
import { type EntryGroup, flattenGroup, getEntryGroup, getLatestEntries } from '@/lib/content';
import { designedMetadata } from '@/lib/designed-pages';
import { formatCount } from '@/lib/format';
import { type Difficulty, difficulties } from '@/lib/schema';
import { folderIndexes } from '@/lib/site';

export const metadata = designedMetadata('/writeups/');

const platformNotes: Record<string, string> = {
  'writeups/hackthebox': 'Máquinas, y challenges de Pwn, Coding, Hardware e IA/ML.',
  'writeups/tryhackme': 'Salas guiadas resueltas paso a paso.',
  'writeups/ctf-fluidattacks': 'Retos de API, criptografía y mobile, por edición.',
};

const dots: Record<Difficulty, string> = { easy: 'bg-lime', medium: 'bg-white', hard: 'bg-danger' };
const NO_DIFFICULTY = 'sin-clasificar';

/** The index of the platform or, while it has none, its only writeup. */
function platformUrl(group: EntryGroup): string | undefined {
  const entries = flattenGroup(group);
  return folderIndexes[group.folder] ?? (entries.length === 1 ? entries[0]?.url : undefined);
}

export default function WriteupsPage() {
  const { groups } = getEntryGroup('writeups');
  const entries = getLatestEntries(Infinity, { section: 'writeups' });
  const platformOf = (slugs: string[]) => slugs[1] ?? '';

  const platforms: FilterOption[] = groups.map(({ folder, name }) => ({ value: platformOf(folder.split('/')), label: name }));
  const levels: FilterOption[] = difficulties
    .filter((level) => entries.some(({ difficulty }) => difficulty === level))
    .map((level) => ({ value: level, label: difficultyName('es', level), dot: dots[level] }));
  if (entries.some(({ difficulty }) => !difficulty)) {
    levels.push({ value: NO_DIFFICULTY, label: 'Sin clasificar', dot: 'bg-muted' });
  }

  return (
    <>
      <SectionHero
        path="/writeups/"
        description="Mis resoluciones de máquinas y retos de CTF, organizadas por plataforma. Todo en laboratorios y entornos autorizados."
      />

      <section className="mx-auto max-w-[90rem] px-4 pt-14 sm:px-6 lg:px-8 lg:pt-20">
        <SectionHeading>Por plataforma</SectionHeading>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {groups.map((group) => {
            const names = flattenGroup(group).map(({ title }) => title.replace(/ Challenge$/, ''));
            const url = platformUrl(group);
            return (
              url && (
                <li key={group.folder} className="grid">
                  <LinkCard
                    href={url}
                    title={<span className="text-xl">{group.name}</span>}
                    description={
                      <>
                        {platformNotes[group.folder]}
                        <span className="mt-3 block font-mono text-xs leading-relaxed text-muted">{names.join(' · ')}</span>
                      </>
                    }
                    footer={formatCount(names.length, 'writeup', 'writeups')}
                  />
                </li>
              )
            );
          })}
        </ul>
      </section>

      <section className="mx-auto max-w-[90rem] px-4 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <SectionHeading className="mb-6">Todos los writeups</SectionHeading>
        <WriteupExplorer
          platforms={platforms}
          difficulties={levels}
          items={entries.map((entry) => ({
            url: entry.url,
            platform: platformOf(entry.slugs),
            difficulty: entry.difficulty ?? NO_DIFFICULTY,
            card: <EntryCard locale="es" entry={entry} />,
          }))}
        />
      </section>
    </>
  );
}
