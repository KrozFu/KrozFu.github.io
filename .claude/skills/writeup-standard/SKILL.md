---
name: writeup-standard
description: >
  Standard structure for HackTheBox, TryHackMe and CTF writeups in this Next.js
  and Fumadocs site. Use whenever creating a writeup under content/writeups/, or
  editing an existing one so it matches the rest. Covers the frontmatter, the
  section skeleton, images, meta.json registration and the validation step.
---

# Writeup standard

There are two page types, **machines** and **challenges**. Read the matching
template before writing, then fill it in: `templates/machine.mdx` or
`templates/challenge.mdx`. The `README.md` of the repository ("Adding content")
is the reference for every frontmatter field and MDX component.

Good examples: `content/writeups/hackthebox/machines/spindle/spindle.mdx` and
`content/writeups/hackthebox/challenges/pwn/r0bob1rd.mdx`.

## Files

| Type | Page |
| --- | --- |
| HackTheBox machine | `content/writeups/hackthebox/machines/<name>/<name>.mdx` |
| HackTheBox challenge | `content/writeups/hackthebox/challenges/<category>/<name>.mdx` |
| TryHackMe room | `content/writeups/tryhackme/<name>/<name>.mdx` |
| Fluid Attacks CTF | `content/writeups/ctf-fluidattacks/<edition>/<category>/<name>/<name>.mdx` |

Images go in the matching folder of `public/`, and are referenced with an
absolute path: `public/writeups/hackthebox/machines/blue/img/nmap.png` is
`/writeups/hackthebox/machines/blue/img/nmap.png` in the page.

## Frontmatter

- `title`: the name of the target. It is the H1, so the body has none.
- `description`: 70 to 160 characters, unique in the site. Name the target, the
  platform and the main techniques.
- `lang: en` only when the body is in English.
- `kind: writeup`, `date`, `platform`, `category`, `difficulty` (`easy`,
  `medium` or `hard`) and, for machines, `os`.
- `tools`: "`tool` — what it was used for". Quote each entry.
- `topics`: the techniques covered.
- `facts`: anything else, such as the creator or the link to the machine.

The page template turns these fields into cards. Do not write cards, icons or a
tools list by hand in the body.

## Body

Keep the language of the writeup; this standardizes the structure, not the
wording. Start the sections at `##`.

- **Machines**: Requisitos previos → Reconocimiento → Enumeración → Explotación →
  Escalamiento de privilegios → Flag. English equivalents are fine.
- **Challenges**: a `Challenge Description` callout, then `## Solution` with one
  `### Step N - <action>` per step, ending with the flag. Some older pages start
  at `###`; leave them, since their anchors are published.

Rules:

- Use `<Callout type="..." title="...">` with a blank line after the opening tag
  and before the closing one.
- Every image needs alternative text that says what it shows.
- The build fails if an image is missing: add the file first, or remove the example
  image of the template.
- Outside code, escape `<` and `{` as `\<` and `\{`.
- Do not publish the flags of active machines: write `<ROOT_FLAG>` as inline code.
- Do not remove the `[#custom-id]` of existing headings.

## After writing

1. **Register the page** in the `meta.json` of its group, copying the form of its
   neighbours: machines use `"...<name>"`, HackTheBox challenges use a link such as
   `"[R0bob1rd](/writeups/hackthebox/challenges/pwn/r0bob1rd)"`.
2. **Validate**, and fix every error before considering it done:

   ```bash
   npm run lint && npm run typecheck && npm run build && npm run verify
   ```
