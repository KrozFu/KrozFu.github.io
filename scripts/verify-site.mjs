#!/usr/bin/env node
// Checks the exported site. Usage: node scripts/verify-site.mjs [out-folder]
// Errors make it exit with 1; notes are informative.
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { find, findAll, parse, squash, textOf, walk } from './verify/html.mjs';
import {
  DEFAULT_LANG,
  NEW_PAGES,
  ORIGIN,
  TRANSLATED_PAGES,
  articleBody,
  decodePath,
  headings,
  listFiles,
  loadPages,
  resolveUrl,
} from './verify/pages.mjs';

const out = resolve(process.argv[2] ?? fileURLToPath(new URL('../out', import.meta.url)));
if (!existsSync(join(out, 'index.html'))) {
  console.error(`No site found in ${out}: run "npm run build" first.`);
  process.exit(2);
}

const baseline = JSON.parse(readFileSync(new URL('./verify/baseline.json', import.meta.url), 'utf8'));
const files = new Set(listFiles(out));
const pages = loadPages(out);
const byUrl = new Map(pages.map((page) => [page.url, page]));
const notFound = files.has('404.html')
  ? { url: '/404.html', file: '404.html', html: readFileSync(join(out, '404.html'), 'utf8') }
  : null;
if (notFound) notFound.root = parse(notFound.html);
const allDocuments = notFound ? [...pages, notFound] : pages;

const errors = new Map();
const notes = [];
const fail = (check, where, message) => {
  if (!errors.has(check)) errors.set(check, []);
  errors.get(check).push(`${where}  ${message}`);
};

const inSvg = (node) => node.tag === 'svg';
const metaContent = (root, name) =>
  squash(find(root, (n) => n.tag === 'meta' && (n.attrs.name === name || n.attrs.property === name))?.attrs.content ?? '');

// URLs
for (const { path } of [...baseline.pages, ...NEW_PAGES.map((path) => ({ path }))]) {
  if (!byUrl.has(path)) fail('urls', path, 'page is missing');
}
if (!notFound) fail('urls', '/404.html', 'page is missing');

// Links, anchors and assets
for (const page of pages) page.ids = idsOf(page.root);
if (notFound) notFound.ids = idsOf(notFound.root);

function idsOf(root) {
  const ids = new Set();
  for (const node of walk(root)) {
    if (node.attrs?.id) ids.add(node.attrs.id);
    if (node.tag === 'a' && node.attrs.name) ids.add(node.attrs.name);
  }
  return ids;
}

const slashless = new Set();

function checkReference(check, page, ref, { isLink = false } = {}) {
  const value = ref.trim();
  if (!value || value === '#') return fail(check, page.url, `empty ${isLink ? 'link' : 'reference'} ("${ref}")`);
  if (/^(data|blob|mailto|tel|javascript|about):/i.test(value)) return;
  const url = resolveUrl(value, page.url);
  if (!url) return fail(check, page.url, `invalid URL "${value}"`);
  if (url.origin !== ORIGIN) {
    if (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(url.hostname)) fail(check, page.url, `points to a local server: ${value}`);
    return;
  }

  const path = decodePath(url.pathname);
  const file = path.slice(1);
  let target;
  if (path.endsWith('/')) target = byUrl.get(path);
  else if (!files.has(file)) {
    target = byUrl.get(`${path}/`);
    if (target && isLink) slashless.add(`${page.url} -> ${value}`);
  } else if (path === '/404.html') target = notFound;
  if (!target && !files.has(file)) return fail(check, page.url, `broken ${isLink ? 'link' : 'reference'}: ${value}`);

  const anchor = decodePath(url.hash.slice(1));
  if (isLink && target && anchor && anchor !== 'top' && !anchor.startsWith(':~:') && !target.ids.has(anchor)) {
    fail('anchors', page.url, `no element with id "${anchor}" in ${target.url} (${value})`);
  }
}

const srcset = (value) => value.split(/,\s+/).map((part) => part.trim().split(/\s+/)[0]).filter(Boolean);
const cssUrls = (css) => [...css.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)\s]*))\s*\)/g)].map((m) => m[1] ?? m[2] ?? m[3]);

for (const page of allDocuments) {
  for (const node of walk(page.root)) {
    if (!node.tag) continue;
    const { tag, attrs } = node;
    if (tag === 'a' || tag === 'area') {
      if ('href' in attrs) checkReference('links', page, attrs.href, { isLink: true });
      continue;
    }
    if (tag === 'link' && !/\b(preconnect|dns-prefetch)\b/.test(attrs.rel ?? '') && 'href' in attrs) checkReference('assets', page, attrs.href);
    if (tag === 'use' || tag === 'image') {
      const href = attrs.href ?? attrs['xlink:href'];
      if (href && !href.startsWith('#')) checkReference('assets', page, href);
    }
    if (/^(img|script|source|video|audio|iframe|embed|track|input)$/.test(tag) && 'src' in attrs) checkReference('assets', page, attrs.src);
    if (tag === 'video' && attrs.poster) checkReference('assets', page, attrs.poster);
    if (tag === 'object' && attrs.data) checkReference('assets', page, attrs.data);
    for (const list of [attrs.srcset, attrs.imagesrcset]) {
      if (list) for (const ref of srcset(list)) checkReference('assets', page, ref);
    }
    if (tag === 'meta' && /^(og:image|og:image:url|twitter:image)$/.test(attrs.property ?? attrs.name ?? '')) {
      const ref = attrs.content ?? '';
      checkReference('assets', page, ref);
      // GitHub Pages sets the content type from the extension.
      if (!/\.(png|jpe?g|webp|gif)$/i.test(resolveUrl(ref, page.url)?.pathname ?? '')) {
        fail('assets', page.url, `social image without an image extension: ${ref}`);
      }
    }
    const css = tag === 'style' ? textOf(node) : (attrs.style ?? '');
    for (const ref of cssUrls(css)) if (!ref.startsWith('#')) checkReference('assets', page, ref);
  }
}
for (const file of files) {
  if (!file.endsWith('.css')) continue;
  const css = readFileSync(join(out, file), 'utf8');
  for (const ref of cssUrls(css)) if (!ref.startsWith('#')) checkReference('assets', { url: `/${file}` }, ref);
}

// Headings, metadata and language
const translationsOf = (url) => TRANSLATED_PAGES.find((group) => Object.values(group).includes(url));
const langOf = (url) => Object.entries(translationsOf(url) ?? {}).find(([, path]) => path === url)?.[0] ?? DEFAULT_LANG;
const seen = { title: new Map(), description: new Map() };
for (const page of allDocuments) {
  const h1 = findAll(page.root, (n) => n.tag === 'h1', inSvg);
  if (h1.length !== 1) fail('h1', page.url, `has ${h1.length} H1 elements, expected 1`);
  else if (!squash(textOf(h1[0]))) fail('h1', page.url, 'H1 is empty');

  const lang = find(page.root, (n) => n.tag === 'html')?.attrs.lang;
  if (lang !== langOf(page.url)) fail('lang', page.url, `<html lang="${lang ?? ''}">, expected "${langOf(page.url)}"`);

  const titleNode = find(page.root, (n) => n.tag === 'title', inSvg);
  page.meta = { title: titleNode ? squash(textOf(titleNode)) : '', description: metaContent(page.root, 'description') };
  if (page === notFound) {
    if (!page.meta.title) fail('metadata', page.url, 'title is missing');
    continue;
  }
  for (const key of ['title', 'description']) {
    const value = page.meta[key];
    if (!value) fail('metadata', page.url, `${key} is missing`);
    else if (seen[key].has(value)) fail('metadata', page.url, `same ${key} as ${seen[key].get(value)}: "${value}"`);
    else seen[key].set(value, page.url);
  }
}

// Translations: canonical, hreflang, og:locale and the language switch
for (const group of TRANSLATED_PAGES) {
  for (const path of Object.values(group)) if (!byUrl.has(path)) fail('translations', path, 'listed in translated-pages.json, but the page is missing');
}

// Differences between two sets of "key value" strings
function compareSets(where, what, expected, actual) {
  for (const item of expected) if (!actual.includes(item)) fail('translations', where, `${what} is missing: ${item}`);
  for (const item of actual) if (!expected.includes(item)) fail('translations', where, `unexpected ${what}: ${item}`);
  if (new Set(actual).size !== actual.length) fail('translations', where, `repeated ${what}`);
}

const alternatesOf = (group) =>
  group ? [...Object.entries(group), ['x-default', group[DEFAULT_LANG]]].map(([lang, path]) => `${lang} ${ORIGIN}${path}`) : [];

for (const page of pages) {
  const group = translationsOf(page.url);
  const lang = langOf(page.url);

  const links = findAll(page.root, (n) => n.tag === 'link');
  const canonical = links.filter((n) => n.attrs.rel === 'canonical').map((n) => n.attrs.href);
  if (canonical.length !== 1 || canonical[0] !== ORIGIN + page.url) {
    fail('translations', page.url, `canonical is "${canonical.join(', ')}", expected "${ORIGIN}${page.url}"`);
  }
  // Every page of a group must list the whole group, itself included, so the links are reciprocal.
  const alternates = links.filter((n) => n.attrs.rel === 'alternate' && 'hreflang' in n.attrs);
  compareSets(page.url, 'hreflang', alternatesOf(group), alternates.map((n) => `${n.attrs.hreflang} ${n.attrs.href}`));
  const ogLocale = metaContent(page.root, 'og:locale');
  if (ogLocale.split('_')[0] !== lang) fail('translations', page.url, `og:locale is "${ogLocale}", expected a locale of "${lang}"`);

  const header = find(page.root, (n) => n.tag === 'header');
  const options = header ? findAll(header, (n) => n.tag === 'a' && 'hreflang' in n.attrs) : [];
  compareSets(page.url, 'switch link', Object.entries(group ?? {}).map(([to, path]) => `${to} ${path}`), options.map((n) => `${n.attrs.hreflang} ${n.attrs.href}`));
  for (const { attrs } of options) {
    if (attrs.lang !== attrs.hreflang) fail('translations', page.url, `switch link to "${attrs.hreflang}" has lang="${attrs.lang ?? ''}"`);
    if ((attrs['aria-current'] === 'page') !== (attrs.hreflang === lang)) {
      fail('translations', page.url, `wrong aria-current on the switch link to "${attrs.hreflang}"`);
    }
  }
  // The logo goes to the home page of the same language.
  const home = translationsOf('/')?.[lang] ?? '/';
  if (header && !findAll(header, (n) => n.tag === 'a' && !('hreflang' in n.attrs)).some((n) => n.attrs.href === home)) {
    fail('translations', page.url, `the header has no link to ${home}`);
  }
}

// Heading ids of every page that MkDocs published, and images of its content pages
let lostTitles = 0;
for (const { path, type, headings: expected, images } of baseline.pages) {
  const page = byUrl.get(path);
  if (!page) continue;
  const designed = type === 'designed';
  const present = new Set(headings(page.root).flatMap((h) => (h.attrs.id ? [h.attrs.id] : [])));
  for (const { level, id } of expected) {
    // Designed pages may keep the anchor on another element.
    if (present.has(id) || ((designed || level === 1) && page.ids.has(id))) continue;
    // On content pages a lost H1 id still lands at the top of the page, so it is only a note.
    if (level === 1 && !designed) lostTitles++;
    else fail('heading ids', path, `no ${designed ? 'element' : 'heading'} with id "${id}" (H${level} in the MkDocs site)`);
  }
  if (designed) continue;
  const shown = new Set(findAll(page.root, (n) => n.tag === 'img').map((n) => resolveUrl(n.attrs.src ?? '', path)?.pathname));
  for (const image of new Set(images)) {
    if (!image.startsWith('/')) continue;
    if (!files.has(decodePath(image).slice(1))) fail('images', path, `file no longer published: ${image}`);
    if (!shown.has(image) && ![...shown].some((src) => src && decodePath(src) === decodePath(image))) {
      fail('images', path, `page no longer shows ${image}`);
    }
  }
}

if (lostTitles) notes.push(`${lostTitles} H1 elements do not keep their MkDocs id (old links to them still open the top of the page)`);

// Alternative text
const GENERIC_ALT = /^(img|image|imagen|images?[-_ ]?\d+|img[-_ ]?\d+|foto|photo|picture|screenshot|captura|captura de pantalla|pasted image.*|figura?|figure|alt|undefined|null|\d+|.*\.(png|jpe?g|webp|gif|svg|avif))$/i;
for (const page of allDocuments) {
  const body = articleBody(page.root);
  const inBody = new Set(body ? walk(body) : []);
  for (const img of findAll(page.root, (n) => n.tag === 'img')) {
    const alt = img.attrs.alt === undefined ? undefined : squash(img.attrs.alt);
    // Outside the article, alt="" is the correct markup for decoration.
    if (alt === '' && !inBody.has(img)) continue;
    if (alt === undefined || GENERIC_ALT.test(alt) || alt === '') {
      fail('alt text', page.url, `${alt === undefined ? 'no alt' : `alt="${alt}"`} on ${img.attrs.src ?? '(no src)'}`);
    }
  }
}

// Google Fonts
const GOOGLE_FONTS = /fonts\.(googleapis|gstatic)\.com/;
for (const page of allDocuments) {
  for (const node of walk(page.root)) {
    if (!node.tag) continue;
    const code = node.tag === 'style' ? textOf(node) : '';
    const attributes = node.tag === 'a' ? '' : Object.values(node.attrs).join(' ');
    if (GOOGLE_FONTS.test(code) || GOOGLE_FONTS.test(attributes)) fail('google fonts', page.url, `requested by <${node.tag}>`);
  }
}
for (const file of files) {
  if (/\.(css|js|mjs)$/.test(file) && GOOGLE_FONTS.test(readFileSync(join(out, file), 'utf8'))) {
    fail('google fonts', `/${file}`, 'mentions a Google Fonts host');
  }
}

// Unconverted source syntax
const LEFTOVERS = [
  [/(^|\s)(!!!|\?\?\?\+?)(\s|$)/, 'admonition marker'],
  [/:(fontawesome|material|octicons|simple)-[a-z0-9-]+:?/, 'icon shortcode'],
  [/\{\s?:?\s?[.#][a-z][\w-]*[^{}]*\}/i, 'attribute list'],
  [/markdown>|markdown="1"/, 'markdown attribute'],
  [/\[#[a-z0-9][\w-]*\]/i, 'explicit heading id'],
  [/<\/?(Callout|Mermaid)\b/, 'MDX component'],
];
const notProse = (node) => /^(pre|code|script|style|noscript|svg|template|textarea)$/.test(node.tag);
for (const page of allDocuments) {
  const attributes = findAll(page.root, (n) => n.tag === 'img' && n.attrs.alt).map((n) => n.attrs.alt);
  for (const text of [squash(textOf(page.root, notProse)), page.meta.description, ...attributes]) {
    for (const [pattern, name] of LEFTOVERS) {
      const match = pattern.exec(text);
      if (!match) continue;
      const context = text.slice(Math.max(0, match.index - 30), match.index + match[0].length + 30);
      fail('leftover syntax', page.url, `${name}: "...${context}..."`);
    }
  }
}

// Sitemap
if (!files.has('sitemap.xml')) fail('sitemap', '/sitemap.xml', 'file is missing');
else {
  const xml = parse(readFileSync(join(out, 'sitemap.xml'), 'utf8'));
  const listed = new Set(findAll(xml, (n) => n.tag === 'loc').map((n) => squash(textOf(n))));
  const paths = new Set();
  for (const loc of listed) {
    const url = URL.canParse(loc) ? new URL(loc) : null;
    if (url?.origin !== ORIGIN) fail('sitemap', '/sitemap.xml', `not a ${ORIGIN} URL: ${loc}`);
    else if (!byUrl.has(decodePath(url.pathname))) fail('sitemap', '/sitemap.xml', `lists a page that does not exist: ${loc}`);
    else paths.add(decodePath(url.pathname));
  }
  for (const { url } of pages) if (!paths.has(url)) fail('sitemap', '/sitemap.xml', `does not list ${url}`);
  for (const entry of findAll(xml, (n) => n.tag === 'url')) {
    const loc = squash(textOf(find(entry, (n) => n.tag === 'loc') ?? { children: [] }));
    const path = URL.canParse(loc) ? decodePath(new URL(loc).pathname) : loc;
    const alternates = findAll(entry, (n) => n.tag === 'xhtml:link').map((n) => `${n.attrs.hreflang} ${n.attrs.href}`);
    compareSets(`/sitemap.xml ${path}`, 'hreflang', alternatesOf(translationsOf(path)), alternates);
  }
}

// GitHub Pages runs Jekyll, which drops /_next/, unless .nojekyll exists. The deploy job creates it.
if (!files.has('.nojekyll')) notes.push('.nojekyll is not in the build: the deploy job in ci.yml adds it');
for (const link of slashless) notes.push(`link without trailing slash, costs a redirect: ${link}`);

const LIMIT = 25;
const CHECKS = ['urls', 'links', 'anchors', 'assets', 'h1', 'lang', 'metadata', 'translations', 'heading ids', 'images', 'alt text', 'google fonts', 'leftover syntax', 'sitemap'];
const bytes = [...files].reduce((sum, file) => sum + statSync(join(out, file)).size, 0);
console.log(`Checked ${pages.length} pages and ${files.size} files (${(bytes / 1e6).toFixed(1)} MB) in ${out}\n`);
for (const check of CHECKS) {
  const found = errors.get(check) ?? [];
  console.log(`${found.length ? 'FAIL' : 'ok  '}  ${check}${found.length ? ` (${found.length})` : ''}`);
  const shown = process.env.VERIFY_ALL ? found : found.slice(0, LIMIT);
  for (const line of shown) console.log(`        ${line}`);
  if (shown.length < found.length) console.log(`        ... and ${found.length - shown.length} more (VERIFY_ALL=1 shows them)`);
}
if (notes.length) console.log(`\nNotes\n${notes.map((note) => `  - ${note}`).join('\n')}`);

const total = [...errors.values()].reduce((sum, list) => sum + list.length, 0);
console.log(total ? `\n${total} errors` : '\nAll checks passed');
process.exitCode = total ? 1 : 0;
