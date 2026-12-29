import { EntryRow, EntryRows } from '@/components/sections/entry-row';
import { GroupList, GroupSection } from '@/components/sections/group-section';
import { SectionHero } from '@/components/sections/section-hero';
import { ButtonLink } from '@/components/ui/button-link';
import { flattenGroup, getEntryGroup } from '@/lib/content';
import { designedMetadata } from '@/lib/designed-pages';
import { formatCount } from '@/lib/format';
import { profiles } from '@/lib/site';

export const metadata = designedMetadata('/writeups/hackthebox/');

export default function HackTheBoxPage() {
  return (
    <>
      <SectionHero
        path="/writeups/hackthebox/"
        parents={['/writeups/']}
        description="Máquinas y challenges que resolví en HackTheBox, desde el reconocimiento hasta la flag."
      >
        <ButtonLink locale="es" href={profiles.hackthebox.url} variant="secondary">
          Mi perfil en HackTheBox
        </ButtonLink>
      </SectionHero>
      <GroupList>
        {getEntryGroup('writeups/hackthebox').groups.map((group) => {
          const entries = flattenGroup(group);
          return (
            <GroupSection key={group.folder} title={group.name} aside={formatCount(entries.length, 'writeup', 'writeups')}>
              <EntryRows>
                {entries.map((entry) => (
                  <EntryRow key={entry.url} entry={entry} />
                ))}
              </EntryRows>
            </GroupSection>
          );
        })}
      </GroupList>
    </>
  );
}
