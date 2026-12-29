import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { find, findAll, hasClass, parse } from './html.mjs';

export const ORIGIN = 'https://krozfu.github.io';

// Designed by hand in the Next.js site: their headings and images may differ from the MkDocs ones.
export const DESIGNED = [
  '/',
  '/articles/',
  '/writeups/',
  '/writeups/hackthebox/',
  '/writeups/ctf-fluidattacks/',
  '/writeups/ctf-fluidattacks/2026-2/',
];
export const NEW_PAGES = ['/courses/', '/en/'];

export const DEFAULT_LANG = 'es';
/** The list that the site uses: [{ es: '/', en: '/en/' }] */
export const TRANSLATED_PAGES = JSON.parse(
  readFileSync(new URL('../../src/i18n/translated-pages.json', import.meta.url), 'utf8'),
);

export function listFiles(dir) {
  return readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(dir, join(entry.parentPath, entry.name)).split(sep).join('/'))
    .sort();
}

// Next.js writes its error pages as folders too; they are not public URLs.
const NOT_PAGES = /^(404|_not-found)\//;

export function loadPages(dir) {
  return listFiles(dir)
    .filter((file) => /(^|\/)index\.html$/.test(file) && !NOT_PAGES.test(file))
    .map((file) => {
      const html = readFileSync(join(dir, file), 'utf8');
      return { url: `/${file.slice(0, -'index.html'.length)}`, file, html, root: parse(html) };
    });
}

export const isCard = (node) => hasClass(node, 'grid') && hasClass(node, 'cards');

// The prose of a page: Fumadocs' body in the new site, Material's article in the old one.
export function articleBody(root) {
  return (
    find(root, (n) => 'data-article-body' in n.attrs) ??
    find(root, (n) => hasClass(n, 'prose')) ??
    find(root, (n) => n.tag === 'article') ??
    find(root, (n) => n.tag === 'main')
  );
}

export const headings = (node) => findAll(node, (n) => /^h[1-6]$/.test(n.tag));

export function resolveUrl(ref, pageUrl) {
  try {
    return new URL(ref, ORIGIN + pageUrl);
  } catch {
    return null;
  }
}

export function decodePath(pathname) {
  try {
    return decodeURIComponent(pathname);
  } catch {
    return pathname;
  }
}
