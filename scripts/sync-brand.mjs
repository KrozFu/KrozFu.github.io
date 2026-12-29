// Generates the brand files of the site from the sibling repo `branding-krozfu`.
//
//   npm run sync-brand -- [path] [--check]
//
// The path can also come from KROZFU_BRAND_DIR. The brand repo is only read.
// The output is committed, so building the site never needs the brand repo.
import { existsSync } from 'node:fs';
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import wawoff2 from 'wawoff2';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const check = args.includes('--check');
const unknown = args.filter((arg) => arg.startsWith('-') && arg !== '--check');
if (unknown.length > 0) fail(`Opción desconocida: ${unknown.join(', ')}`);

const brandArg = args.find((arg) => !arg.startsWith('-')) ?? process.env.KROZFU_BRAND_DIR;
if (!brandArg) {
  fail(
    'Falta la ruta del repo de marca.\n' +
      '  npm run sync-brand -- /ruta/a/branding-krozfu\n' +
      '  KROZFU_BRAND_DIR=/ruta/a/branding-krozfu npm run sync-brand',
  );
}
const brand = path.resolve(brandArg);
if (!existsSync(path.join(brand, 'tokens/tokens.json'))) {
  fail(`No encuentro tokens/tokens.json en ${brand}. ¿Es la carpeta branding-krozfu?`);
}

const LOGOS = [
  'krozfu-isotype-color',
  'krozfu-wordmark-white',
];
const FAVICONS = [
  'favicon.svg',
  'apple-touch-icon.png',
];
const HERO_BACKGROUNDS = ['hero', 'courses', 'projects', 'writeups'];
// Shown faded behind the article header, so the small size is enough.
const ARTICLE_BACKGROUNDS = ['article-cables', 'article-enamel'];
const SMALL_WIDTH = 1280;

// Directories owned by this script: a file in them that it does not generate is stale.
const OWNED_DIRS = ['public/brand', 'src/fonts'];

const source = (file) => readFile(path.join(brand, file));

/** @type {Map<string, Buffer>} */
const output = new Map();

const tokens = JSON.parse(await source('tokens/tokens.json'));
output.set('src/styles/brand.generated.css', Buffer.from(renderCss(tokens)));
output.set('src/styles/brand.generated.ts', Buffer.from(renderTs(tokens)));

for (const name of LOGOS) {
  output.set(`public/brand/logo/${name}.svg`, await source(`logo/svg/${name}.svg`));
}
for (const name of FAVICONS) {
  output.set(`public/brand/favicon/${name}`, await source(`favicon/${name}`));
}
output.set('public/favicon.ico', await source('favicon/favicon.ico'));

for (const name of [...HERO_BACKGROUNDS, ...ARTICLE_BACKGROUNDS]) {
  const large = await source(`backgrounds/site/${name}-2560x1440.webp`);
  if (HERO_BACKGROUNDS.includes(name)) output.set(`public/brand/backgrounds/${name}-2560.webp`, large);
  output.set(
    `public/brand/backgrounds/${name}-${SMALL_WIDTH}.webp`,
    await sharp(large).resize({ width: SMALL_WIDTH }).webp({ quality: 78, effort: 6 }).toBuffer(),
  );
}
for (const name of ['SpaceGrotesk', 'JetBrainsMono']) {
  const ttf = await source(`assets/fonts/${name}.ttf`);
  output.set(`src/fonts/${name}.woff2`, Buffer.from(await wawoff2.compress(ttf)));
}

const stale = [];
for (const dir of OWNED_DIRS) {
  const abs = path.join(root, dir);
  if (!existsSync(abs)) continue;
  for (const entry of await readdir(abs, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const file = path.relative(root, path.join(entry.parentPath, entry.name));
    if (!output.has(file)) stale.push(file);
  }
}

const changed = [];
for (const [file, content] of output) {
  const abs = path.join(root, file);
  if (existsSync(abs) && content.equals(await readFile(abs))) continue;
  changed.push(file);
  if (check) continue;
  await mkdir(path.dirname(abs), { recursive: true });
  await writeFile(abs, content);
}
if (!check) for (const file of stale) await rm(path.join(root, file));

for (const file of changed) console.log(`${check ? 'desactualizado' : 'escrito'}  ${file}`);
for (const file of stale) console.log(`${check ? 'sobra' : 'borrado'}  ${file}`);
const drift = changed.length + stale.length;
if (check && drift > 0) fail(`${drift} archivos no coinciden con la marca. Corre: npm run sync-brand`);
console.log(drift === 0 ? `${output.size} archivos de marca al día.` : `${drift} cambios aplicados.`);

function renderCss({ color, tagline }) {
  const kebab = (name) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
  const vars = Object.entries(color).map(([name, { value }]) => `  --kzf-${kebab(name)}: ${value.toLowerCase()};`);
  return [
    '/* Generado por scripts/sync-brand.mjs desde branding-krozfu/tokens/tokens.json. No editar. */',
    ':root {',
    ...vars,
    '',
    '  /* Transparencias del lima, no son colores nuevos */',
    '  --kzf-lime-12: color-mix(in srgb, var(--kzf-lime) 12%, transparent);',
    '  --kzf-lime-25: color-mix(in srgb, var(--kzf-lime) 25%, transparent);',
    '',
    '  --kzf-tagline-tracking: 0.28em;',
    '}',
    '',
    `/* ${tagline} */`,
    '',
  ].join('\n');
}

function renderTs({ color, tagline }) {
  const entries = Object.entries(color).map(([name, { value }]) => `  ${name}: '${value}',`);
  return [
    '// Generado por scripts/sync-brand.mjs desde branding-krozfu/tokens/tokens.json. No editar.',
    'export const brandColors = {',
    ...entries,
    '} as const;',
    '',
    `export const brandTagline = '${tagline}';`,
    '',
  ].join('\n');
}

function fail(message) {
  console.error(message);
  process.exit(1);
}
