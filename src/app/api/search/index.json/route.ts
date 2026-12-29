import { type AdvancedIndex, createSearchAPI } from 'fumadocs-core/search/server';
import { difficultyName } from '@/i18n';
import { defaultLocale, locales } from '@/i18n/config';
import { getBreadcrumbs } from '@/lib/content';
import { designedLocale, designedPages, designedPaths } from '@/lib/designed-pages';
import { plainText } from '@/lib/format';
import { splitCode } from '@/lib/search-records';
import { type ContentPage, publicUrl, source } from '@/lib/source';

export const revalidate = false;

// The .json name lets GitHub Pages compress the index.
export const { staticGET: GET } = createSearchAPI('advanced', {
  // Nothing sorts the results, and the sort data is a third of the file.
  sort: { enabled: false },
  indexes: async () => [
    // A translation has nothing new: it would only repeat the results of the original.
    ...designedPaths.filter((path) => designedLocale(path) === defaultLocale).map(designedIndex),
    ...(await Promise.all(source.getPages().map(contentIndex))),
  ],
});

function designedIndex(path: keyof typeof designedPages): AdvancedIndex {
  const { title, description } = designedPages[path];
  return { id: path, url: path, title, description, structuredData: { headings: [], contents: [] } };
}

async function contentIndex(page: ContentPage): Promise<AdvancedIndex> {
  const { title, description, platform, category, difficulty, difficultyRange, os, tools, topics, facts } = page.data;
  const { headings, contents } = await page.data.structuredData();
  // The info cards are not in the body, so index them here.
  const details = [
    platform,
    category,
    // In every language, so that `fácil` and `easy` both find it
    ...(difficulty ? locales.map((locale) => difficultyName(locale, difficulty, difficultyRange)) : []),
    os,
    ...topics,
    ...tools,
    ...facts.map(({ label, value }) => `${label}: ${value}`),
  ].filter((value) => value !== undefined);

  return {
    id: page.url,
    url: publicUrl(page.url),
    title,
    description,
    breadcrumbs: getBreadcrumbs(page.url)
      .slice(1)
      .map(({ name }) => name),
    structuredData: {
      headings,
      contents: [
        ...(details.length > 0 ? [{ heading: undefined, content: plainText(details.join(' · ')) }] : []),
        ...splitCode(contents),
      ],
    },
  };
}
