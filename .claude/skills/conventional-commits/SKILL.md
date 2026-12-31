---
name: conventional-commits
description: >
  Commit rules for this repository. Use EVERY time a git commit is about to be
  created (or the user asks to commit, save, or push changes). Enforces the
  Conventional Commits format written in English, forbids Co-Authored-By /
  attribution trailers, and requires explicit user confirmation of the exact
  message before running git commit.
---

# Conventional commits

Every commit in this repository follows these rules. They override any default
commit or attribution guidance.

## 1. Never commit without confirmation

1. Inspect the changes: `git status --short` and `git diff --staged` (or `git diff`).
2. Propose to the user:
   - the exact list of files that will be staged, and
   - the exact commit message (header + optional body).
3. **Wait for the user's explicit approval** ("sí", "ok", "dale", "yes"...).
   Approval of an earlier commit does not carry over to a new one.
4. Only then run `git add <files>` and `git commit`. If the user edits the
   message, use their version verbatim.

Never use `git commit --amend`, `--no-verify`, or push without being asked.

## 2. Message format

```
<type>(<scope>): <description>

[optional body]

[optional footer(s)]
```

- **Language: English only** — header, body and footers. The site content is
  in Spanish, but commit messages are not.
- **Header:** max ~72 characters, imperative mood ("add", "fix", not
  "added"/"adds"), lowercase description, no trailing period.
- **Scope:** optional, lowercase, names the area touched. Common scopes here:
  `courses`, `writeups`, `articles`, `ai`, `index`, `css`, `assets`, `nav`,
  `ci`, `deps`.
- **Body:** optional; explain *what* and *why*, wrapped at ~72 chars, separated
  from the header by a blank line.
- **Breaking changes:** `type(scope)!: ...` and/or a `BREAKING CHANGE:` footer.

### Types

| Type | Use for |
| --- | --- |
| `feat` | New page, guide, writeup, course session or site feature |
| `fix` | Correcting wrong content, broken links, broken rendering |
| `docs` | README / CLAUDE.md / repo documentation (not site content) |
| `style` | Formatting, CSS, icons, indentation — no content meaning change |
| `refactor` | Reorganizing files/structure without changing output |
| `perf` | Build or asset performance (e.g. image optimization) |
| `build` | `package.json`, Next.js / Fumadocs configuration, dependencies |
| `ci` | `.github/workflows/` |
| `chore` | Maintenance that fits nothing else |
| `revert` | Reverting a previous commit |

### Examples

```
feat(courses): add storage and backups guide for operating systems
fix(writeups): correct R0bob1rd difficulty to medium
style(css): add difficulty color classes to the badge
build(deps): update fumadocs
```

## 3. No attribution trailers

Do **not** add `Co-Authored-By:`, `Generated with Claude Code`, or any other
attribution line to commit messages or PR descriptions.

## 4. Pre-commit checklist

- [ ] Message is in English and matches `<type>(<scope>): <description>`.
- [ ] One logical change per commit; split unrelated changes and propose each.
- [ ] New pages under `content/` are registered in the `meta.json` of their section.
- [ ] `npm run lint`, `typecheck`, `build` and `verify` pass when content, code or config changed.
- [ ] No secrets, `out/` output, or unrelated files staged.
- [ ] The user approved the files and the exact message.
