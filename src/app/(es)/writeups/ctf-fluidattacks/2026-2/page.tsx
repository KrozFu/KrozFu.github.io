import { EntryRow, EntryRows } from '@/components/sections/entry-row';
import { GroupList, GroupSection } from '@/components/sections/group-section';
import { SectionHero } from '@/components/sections/section-hero';
import { flattenGroup, getEntryGroup } from '@/lib/content';
import { designedMetadata } from '@/lib/designed-pages';
import { formatCount } from '@/lib/format';

export const metadata = designedMetadata('/writeups/ctf-fluidattacks/2026-2/');

export default function FluidAttacksEditionPage() {
  return (
    <>
      <SectionHero
        path="/writeups/ctf-fluidattacks/2026-2/"
        parents={['/writeups/', '/writeups/ctf-fluidattacks/']}
        description="Los retos de API, criptografía y mobile que resolví en esta edición, con la técnica que usé en cada uno."
      />
      <GroupList>
        {getEntryGroup('writeups/ctf-fluidattacks/2026-2').groups.map((category) => {
          const entries = flattenGroup(category);
          return (
            <GroupSection key={category.folder} title={category.name} aside={formatCount(entries.length, 'reto', 'retos')}>
              <EntryRows>
                {entries.map((entry) => (
                  <EntryRow key={entry.url} entry={entry} hideCategory />
                ))}
              </EntryRows>
            </GroupSection>
          );
        })}
      </GroupList>
    </>
  );
}
