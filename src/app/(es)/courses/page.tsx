import { EntryRow, EntryRows } from '@/components/sections/entry-row';
import { GroupList, GroupSection } from '@/components/sections/group-section';
import { SectionHero } from '@/components/sections/section-hero';
import { type Entry, flattenGroup, getEntryGroup } from '@/lib/content';
import { designedMetadata } from '@/lib/designed-pages';
import { formatCount } from '@/lib/format';

export const metadata = designedMetadata('/courses/');

function sessionName(entry: Entry): string | undefined {
  const number = /^session-(\d+)$/.exec(entry.slugs.at(-1) ?? '')?.[1];
  return number && `Sesión ${number}`;
}

export default function CoursesPage() {
  return (
    <>
      <SectionHero
        path="/courses/"
        description="El material de mis cursos, sesión por sesión: los conceptos, los comandos y las guías para que los repitas en tu propio laboratorio."
      />
      <GroupList>
        {getEntryGroup('courses').groups.map((course) => (
          <GroupSection
            key={course.folder}
            title={course.name}
            aside={formatCount(flattenGroup(course).length, 'publicación', 'publicaciones')}
          >
            <EntryRows>
              {course.entries.map((entry) => (
                <EntryRow key={entry.url} entry={entry} marker={sessionName(entry)} />
              ))}
            </EntryRows>
            {course.groups.map((group) => (
              <div key={group.folder} className="mt-10">
                <h3 className="mb-4 text-sm font-semibold tracking-label text-white uppercase">{group.name}</h3>
                <EntryRows>
                  {flattenGroup(group).map((entry) => (
                    <EntryRow key={entry.url} entry={entry} as="h4" />
                  ))}
                </EntryRows>
              </div>
            ))}
          </GroupSection>
        ))}
      </GroupList>
    </>
  );
}
