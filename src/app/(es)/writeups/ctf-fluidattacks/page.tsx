import { GroupList, GroupSection } from '@/components/sections/group-section';
import { SectionHero } from '@/components/sections/section-hero';
import { LinkCard } from '@/components/ui/card';
import { flattenGroup, getEntryGroup } from '@/lib/content';
import { designedMetadata } from '@/lib/designed-pages';
import { formatCount, formatList } from '@/lib/format';
import { folderIndexes } from '@/lib/site';

export const metadata = designedMetadata('/writeups/ctf-fluidattacks/');

export default function FluidAttacksPage() {
  return (
    <>
      <SectionHero
        path="/writeups/ctf-fluidattacks/"
        parents={['/writeups/']}
        description="Retos que resolví en las distintas ediciones del CTF de Fluid Attacks."
      />
      <GroupList>
        {getEntryGroup('writeups/ctf-fluidattacks').groups.map((edition) => (
          <GroupSection
            key={edition.folder}
            title={`Edición ${edition.name}`}
            aside={formatCount(flattenGroup(edition).length, 'reto', 'retos')}
          >
            <LinkCard
              href={folderIndexes[edition.folder] ?? `/${edition.folder}/`}
              title={<span className="text-xl sm:text-2xl">Ver la edición {edition.name}</span>}
              description={`Retos de ${formatList(edition.groups.map(({ name }) => name))}.`}
              className="p-6 sm:p-8"
              footer={
                <dl className="mt-4 grid gap-x-8 gap-y-5 border-t border-line pt-6 text-sm sm:grid-cols-3">
                  {edition.groups.map((category) => (
                    <div key={category.folder}>
                      <dt className="font-semibold text-white">{category.name}</dt>
                      {flattenGroup(category).map(({ url, title }) => (
                        <dd key={url} className="mt-1.5 text-muted">
                          {title.replace(/ Challenge$/, '')}
                        </dd>
                      ))}
                    </div>
                  ))}
                </dl>
              }
            />
          </GroupSection>
        ))}
      </GroupList>
    </>
  );
}
