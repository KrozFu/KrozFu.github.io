import { EntryRow, EntryRows } from '@/components/sections/entry-row';
import { GroupList, GroupSection } from '@/components/sections/group-section';
import { SectionHero } from '@/components/sections/section-hero';
import { getEntriesByTopic } from '@/lib/content';
import { designedMetadata } from '@/lib/designed-pages';
import { formatCount } from '@/lib/format';

export const metadata = designedMetadata('/articles/');

export default function ArticlesPage() {
  const groups = getEntriesByTopic('articles', 'Más proyectos');

  return (
    <>
      <SectionHero
        path="/articles/"
        description="Mis tutoriales y proyectos de infraestructura, redes y ciberseguridad, con los comandos y las configuraciones paso a paso."
      />
      <GroupList>
        {groups.map((group) => (
          <GroupSection
            key={group.title}
            title={group.title}
            aside={formatCount(group.entries.length, 'proyecto', 'proyectos')}
          >
            <EntryRows>
              {group.entries.map((entry) => (
                <EntryRow key={entry.url} entry={entry} />
              ))}
            </EntryRows>
          </GroupSection>
        ))}
      </GroupList>
    </>
  );
}
