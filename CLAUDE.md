# CLAUDE.md

Guidance for Claude Code when working in this repository.

Personal site of **KrozFu** (writeups, technical articles and courses), published at https://krozfu.github.io/. It is a static export of a Next.js (App Router) app, with Fumadocs for the MDX content and Tailwind CSS for the styles.

**Read `README.md` first.** It documents the stack, the commands, the project structure, the frontmatter, the MDX components, the translations and the deployment. This file only adds what an agent tends to get wrong.

## Commands

```bash
npm ci
npm run dev        # http://localhost:3000
npm run lint && npm run typecheck && npm run build && npm run verify
```

The last line is what CI runs. `verify` reads `out/`, so run it after a build. Run all four before proposing a commit.

## Content

- The site no longer uses MkDocs. There is no `docs/` or `mkdocs.yml`: pages are `.mdx` files in `content/`, and their images go in the same path under `public/`.
- `title` in the frontmatter is the H1, and the template renders the information and tools cards from the rest. Do not repeat any of it in the body.
- A new page also needs its entry in the `meta.json` of its section.
- Do not use Material syntax (`!!!`, `:material-...:`, `<div class="grid cards">`). Use `<Callout>` and `<Mermaid>`.
- Outside code, escape `<` and `{` as `\<` and `\{`.
- Keep the existing `[#custom-id]` anchors and published URLs. `scripts/verify/baseline.json` protects the ones from the old site.
- The content is in Spanish and addresses the reader as "tú". Some writeups are in English and set `lang: en`.
- For a writeup, follow the `writeup-standard` skill.

## Code

- Interface texts live in `src/i18n/es.ts` and `src/i18n/en.ts`, never in the components. Change both.
- Do not edit generated files (`src/styles/*.generated.*`, `src/fonts/`, `public/brand/`). They come from the `branding-krozfu` repository through `npm run sync-brand`.
- The site is dark only, and it is exported as static files: nothing can depend on a server at runtime.

## Deployment

A push to `main` publishes the site. Work on a branch and open a pull request; never push to `main` or `gh-pages` by hand.

## Commits

Always follow the `conventional-commits` skill (`.claude/skills/conventional-commits/SKILL.md`):

- Conventional Commits format (`type(scope): description`), written **in English**.
- **Never** add `Co-Authored-By:` or any other attribution line to commits or PR descriptions.
- **Never** run `git commit` without first showing the files and exact message and getting the user's explicit confirmation.
