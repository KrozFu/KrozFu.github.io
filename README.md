# krozfu.github.io

Personal site of KrozFu: cybersecurity writeups (HackTheBox, TryHackMe, CTFs), technical articles and course material. It is published at <https://krozfu.github.io/>. The content is in Spanish, except for some writeups in English. The home page is in Spanish at `/` and in English at `/en/`.

## Stack

- [Next.js](https://nextjs.org/) (App Router) and TypeScript, exported as a static site: GitHub Pages does not run a server.
- [Fumadocs](https://fumadocs.dev/) for the MDX content, navigation, table of contents and search.
- Tailwind CSS, with colors, fonts and logo taken from the KrozFu brand. Dark mode only.

## Requirements

- Node.js 24, the version used in CI, and npm.

```bash
npm ci
```

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server at <http://localhost:3000> |
| `npm run lint` | ESLint |
| `npm run typecheck` | Route types and TypeScript |
| `npm run build` | Exports the site to `out/` |
| `npm run verify` | Checks `out/`; run it after a build |
| `npm run sync-brand` | Regenerates the brand files |

To see the exported site as it will be published, run `npx serve out`.

### What `verify` checks

Published URLs, links, anchors, assets, one H1 per page, unique titles and descriptions, language, translations (canonical, hreflang and language switch), image alternative text, requests to Google Fonts, unconverted MkDocs syntax and the sitemap. It prints up to 25 errors per check; `VERIFY_ALL=1 npm run verify` prints them all.

`scripts/verify/baseline.json` lists the URLs, heading ids and images that the previous MkDocs site published, so that old links keep working. New pages do not need to be added to it. If you remove or rename an old page on purpose, delete its entry.

## Project structure

```text
content/             Articles, writeups and courses (.mdx) and their navigation (meta.json)
public/              Static files. Images follow the same folders as content/
public/brand/        Brand files (generated)
scripts/             Brand sync and site checks
src/app/             Routes: home, section pages, content pages, search, sitemap
src/components/      Interface components
src/i18n/            Interface texts per language, and the list of translated pages
src/lib/             Content source and shared code
src/fonts/           Local fonts (generated)
src/styles/          Brand tokens (generated)
```

## Adding content

The path of the file is the path of the page: `content/articles/wireguard/wireguard.mdx` is published at `/articles/wireguard/wireguard/`.

1. Create the `.mdx` file:

   | Type | Path | `kind` |
   | --- | --- | --- |
   | HackTheBox machine | `content/writeups/hackthebox/machines/<name>/<name>.mdx` | `writeup` |
   | HackTheBox challenge | `content/writeups/hackthebox/challenges/<category>/<name>.mdx` | `writeup` |
   | TryHackMe room | `content/writeups/tryhackme/<name>/<name>.mdx` | `writeup` |
   | Fluid Attacks CTF | `content/writeups/ctf-fluidattacks/<edition>/<category>/<name>/<name>.mdx` | `writeup` |
   | Article | `content/articles/<topic>/<name>.mdx` | `article` |
   | Course session | `content/courses/<course>/session-<nn>.mdx` | `course` |

2. Fill in the frontmatter, described below.
3. Put the images in the matching folder of `public/`, for example `public/writeups/hackthebox/machines/blue/img/`.
4. Add the page to the `meta.json` of its folder, which sets the order of the navigation. In `content/articles/meta.json`, put it under its topic (`---Topic---`); the Projects page uses the same topics.
5. Run `npm run build && npm run verify`.

### Frontmatter

```yaml
---
title: Blue
description: Writeup de Blue, máquina Windows fácil de HackTheBox. Enumeración de SMB y explotación de MS17-010 con Metasploit y con un script de Python.
lang: en # only when the body is in English
kind: writeup
date: 2024-05-26
platform: HackTheBox
category: Machine
difficulty: easy
os: Windows
tools:
  - "`nmap` — Reconnaissance & port scanning"
  - "`metasploit` — MS17-010 exploitation"
facts:
  - label: Creator
    value: ch4p
---
```

| Field | Required | Value |
| --- | --- | --- |
| `title` | Yes | Shown as the H1. Do not repeat it in the body |
| `description` | Yes | Summary of the page, 70 to 160 characters, different on every page |
| `lang` | No | `en` when the title and the body are in English. Without it, the page is in Spanish |
| `kind` | Yes | `article`, `writeup` or `course` |
| `date` | Yes | Publication date, `YYYY-MM-DD` |
| `platform`, `category`, `os` | No | Text |
| `difficulty` | No | `easy`, `medium` or `hard`. Each site language shows its own word |
| `difficultyRange` | No | Only for an entry between two levels, for example `[easy, medium]`. The filters use `difficulty` |
| `tools`, `topics` | No | Lists of text. They accept inline Markdown |
| `facts` | No | Any other data, as a list of `label` and `value` |

The page template shows this data as the information and tools cards, so leave it out of the body.

### Body

Write plain Markdown and start the sections at `##`. In addition:

````mdx
<Callout type="note" title="Nota">
Text of the callout. The types are abstract, info, note, tip, success, warning and danger.
</Callout>

![Resultado de nmap con los puertos 135, 139 y 445 abiertos](/writeups/hackthebox/machines/blue/img/nmap.png)

## Título de la sección [#id-propio]

<Mermaid title="Diagrama de dos pasos: A lleva a B" chart={`flowchart LR; A --> B`} />
````

- Describe what each diagram shows in its `title`: screen readers announce it.
- Describe what each image shows in its alternative text; `verify` rejects empty or generic text such as `img`.
- `[#id-propio]` is optional and sets the anchor of the heading. Keep the ones that exist: they preserve old links.
- MDX reads `<` and `{` as code. Outside code blocks and inline code, escape them as `\<` and `\{`.

## Translations

Every interface text of the home page, the header, the footer and the search is in `src/i18n/es.ts` and `src/i18n/en.ts`. `es.ts` defines which texts exist: if `en.ts` lacks one, `npm run typecheck` fails.

Articles, courses, writeups and their indexes are not translated. Each entry only says its own language, with `lang` in the frontmatter. The language switch appears only on the pages of `src/i18n/translated-pages.json`.

To translate another designed page, for example `/courses/`:

1. Move the content of `src/app/(es)/courses/page.tsx` to a component that receives `locale`, and its texts to `es.ts` and `en.ts`. `src/components/home/home-page.tsx` is the example.
2. Create `src/app/(en)/en/courses/page.tsx`, which renders that component with `locale="en"`. The routes in `(es)` and `(en)` have a root layout each, which sets `<html lang>`.
3. Add `/en/courses/` to `src/lib/designed-pages.ts`, with its title, its description and `locale: 'en'`. The metadata, the share image and the sitemap come from there.
4. Add `{ "es": "/courses/", "en": "/en/courses/" }` to `src/i18n/translated-pages.json`. The switch, the hreflang links and `verify` read it.
5. Point the links of the English pages to the new page. The header and the footer take theirs from `sections` in `src/lib/site.ts`, which today has one URL per section.
6. Run `npm run typecheck && npm run build && npm run verify`.

A page with a new language also needs that language in `locales` (`src/i18n/config.ts`), its texts and its own root layout.

## Brand files

Colors, fonts, logo, favicon and backgrounds come from the `branding-krozfu` repository. Do not edit the generated files by hand: change the brand repository and regenerate them.

```bash
npm run sync-brand -- /path/to/branding-krozfu
npm run sync-brand -- /path/to/branding-krozfu --check   # Only reports whether they are up to date
```

The generated files are committed, so building the site does not need the brand repository.

## Deployment

`.github/workflows/ci.yml` runs lint, typecheck, build and verify on every pull request and on every push to `main`. If they pass on `main`, it commits the content of `out/` to the root of the `gh-pages` branch, together with a `.nojekyll` file. Without that file, GitHub Pages would not serve the `_next/` folder.

In the repository settings, Pages must stay on "Deploy from a branch", with `gh-pages` and `/ (root)`.

To undo a deployment, revert the change in `main`; the site is published again.
