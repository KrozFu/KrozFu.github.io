import type * as PageTree from 'fumadocs-core/page-tree';
import { findNeighbour, findPath, flattenTree } from 'fumadocs-core/page-tree';
import { defaultLocale, type Locale } from '@/i18n/config';
import { sections, folderIndexes, type Section, type SectionId } from './site';
import { type ContentPage, publicUrl, source } from './source';
import type { Difficulty, Kind } from './schema';

/** A content page without its body: what cards and lists need. */
export interface Entry {
  /** With the last slash */
  url: string;
  slugs: string[];
  section: SectionId;
  title: string;
  /** Always in Spanish */
  description: string;
  /** Language of the title and the body */
  lang: Locale;
  kind: Kind;
  /** YYYY-MM-DD */
  date: string;
  platform?: string;
  category?: string;
  difficulty?: Difficulty;
  difficultyRange?: Difficulty[];
  os?: string;
  tools: string[];
  topics: string[];
  facts: { label: string; value: string }[];
}

export interface EntryFilter {
  section?: SectionId;
  /** Only pages under this folder of content/, like `writeups/hackthebox` */
  folder?: string;
}

function toEntry(page: ContentPage): Entry {
  const { title, description, lang, kind, date, platform, category, difficulty, difficultyRange, os, tools, topics, facts } =
    page.data;
  return {
    url: publicUrl(page.url),
    slugs: page.slugs,
    section: getSection(page.slugs).id,
    title,
    description,
    lang: lang ?? defaultLocale,
    kind,
    date,
    platform,
    category,
    difficulty,
    difficultyRange,
    os,
    tools,
    topics,
    facts,
  };
}

export function getSection(slugs: string[]): Section {
  const section = sections.find(({ id }) => id === slugs[0]);
  if (!section) throw new Error(`content/${slugs.join('/')} no está en ninguna sección`);
  return section;
}

/** Pages in navigation order (the one of the meta.json files). */
export function getEntries({ section, folder }: EntryFilter = {}): Entry[] {
  const order = new Map(flattenTree(source.getPageTree().children).map((item, index) => [publicUrl(item.url), index]));
  const last = order.size;
  return source
    .getPages()
    .map(toEntry)
    .filter(
      (entry) =>
        (!section || entry.section === section) &&
        (!folder || entry.url.startsWith(`/${folder}/`)),
    )
    .sort((a, b) => (order.get(a.url) ?? last) - (order.get(b.url) ?? last));
}

/** Newest first; pages of the same day keep the navigation order. */
export function getLatestEntries(limit: number, filter?: EntryFilter): Entry[] {
  return getEntries(filter)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, limit);
}

/** The navigation subtree of a folder of content/, like `courses/operating-systems`. */
export function getFolder(folder: string): PageTree.Folder | undefined {
  const path = findPath(source.getPageTree().children, (node) => folderPath(node) === folder);
  const node = path?.at(-1);
  return node?.type === 'folder' ? node : undefined;
}

export interface EntryGroup {
  /** Folder of content/ */
  folder: string;
  name: string;
  /** Pages directly in the folder */
  entries: Entry[];
  groups: EntryGroup[];
}

/** Pages of a folder grouped like the navigation, with the folder names of meta.json. */
export function getEntryGroup(folder: string): EntryGroup {
  const node = getFolder(folder);
  if (!node) return { folder, name: folder, entries: [], groups: [] };
  const byUrl = new Map(getEntries({ folder }).map((entry) => [entry.url, entry]));
  return toGroup(node, byUrl);
}

function toGroup(node: PageTree.Folder, byUrl: Map<string, Entry>): EntryGroup {
  const group: EntryGroup = { folder: folderPath(node) ?? '', name: String(node.name), entries: [], groups: [] };
  for (const child of node.children) {
    if (child.type === 'folder') group.groups.push(toGroup(child, byUrl));
    const entry = child.type === 'page' ? byUrl.get(publicUrl(child.url)) : undefined;
    if (entry) group.entries.push(entry);
  }
  return group;
}

export interface Topic {
  name: string;
  nodes: PageTree.Node[];
}

/** Splits navigation nodes by the `---Topic---` separators of meta.json. */
export function splitTopics(nodes: PageTree.Node[]): { ungrouped: PageTree.Node[]; topics: Topic[] } {
  const ungrouped: PageTree.Node[] = [];
  const topics: Topic[] = [];
  for (const node of nodes) {
    if (node.type === 'separator') topics.push({ name: String(node.name), nodes: [] });
    else (topics.at(-1)?.nodes ?? ungrouped).push(node);
  }
  return { ungrouped, topics };
}

/** Entries of a folder by topic. Pages that meta.json does not list go last, under `otherName`. */
export function getEntriesByTopic(folder: string, otherName: string): { title: string; entries: Entry[] }[] {
  const entries = getEntries({ folder });
  const { topics } = splitTopics(getFolder(folder)?.children ?? []);
  const groups = topics.map(({ name, nodes }) => {
    const urls = new Set(flattenTree(nodes).map((item) => publicUrl(item.url)));
    return { title: name, entries: entries.filter(({ url }) => urls.has(url)) };
  });
  const grouped = new Set(groups.flatMap((group) => group.entries));
  return [...groups, { title: otherName, entries: entries.filter((entry) => !grouped.has(entry)) }].filter(
    (group) => group.entries.length > 0,
  );
}

export interface Crumb {
  name: string;
  url?: string;
}

export function getBreadcrumbs(url: string): Crumb[] {
  const path = findPath(source.getPageTree().children, (node) => node.type === 'page' && node.url === url) ?? [];
  const folders = path.filter((node) => node.type === 'folder');
  return [
    { name: 'Inicio', url: '/' },
    ...folders.map((node) => ({ name: String(node.name), url: folderIndexes[folderPath(node) ?? ''] })),
  ];
}

/** Previous and next page inside the same section. */
export function getNeighbours(page: ContentPage) {
  const folder = getFolder(getSection(page.slugs).id);
  if (!folder) return {};
  return findNeighbour({ name: folder.name, children: folder.children }, page.url);
}

export function folderPath(node: PageTree.Node): string | undefined {
  return node.type === 'folder' ? node.$ref?.folder : undefined;
}

/** Pages of a group and of the groups inside it. */
export function flattenGroup(group: EntryGroup): Entry[] {
  return [...group.entries, ...group.groups.flatMap(flattenGroup)];
}
