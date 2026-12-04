---
name: portfolio-publish
description: Take a record file from records/ (made by /portfolio-record) and draft every change it needs across the portfolio site, CV, wins.md, the project's PORTFOLIO.md card and paste-ready LinkedIn text. Shows the diff and waits for Gagan's approval before committing or pushing. Use when he says /portfolio-publish <record>, or "publish this record".
---

# portfolio-publish — record to portfolio, with approval

Input: a path like `records/2026-12-abc.md`. If none given, list records with `status: draft` or `ready` and ask which; leave test records out of the list.

**Test records are never published.** If the record has `test: true` in its frontmatter, or its title starts with `TEST`, stop before any other step: say it is a test record and edit nothing. Only Gagan removing the flag himself changes this.
Next.js here is a newer version than you know: read `AGENTS.md` and `node_modules/next/dist/docs/` before touching any code beyond the data files.

## 1. Read and check (no edits yet)
- Read the record, `src/data/projects.ts` header comments, `src/data/resume.ts`, `wins.md`, `templates/PORTFOLIO-card.md`.
- Stop and ask if the record has `TO FILL` in a field the target needs (dates, role, title). Other TO FILL items are simply left out.
- Run `npm run check:portfolio` and note what is already stale.
- If the record has a public link, check it resolves (`gh repo view` for GitHub: must be PUBLIC to link; private → `repoPrivate: true`, no link).

## 2. Decide targets (tell him the plan in one short list)
| Record type | Site | Other |
|---|---|---|
| project | new entry in `projects` array (`src/data/projects.ts`); add slug to `scripts/projects-local.json` | PORTFOLIO.md in the project repo from the template |
| internship / job / contract | new entry at the right date position in `experience` (`src/data/resume.ts`) | — |
| paper / research | no section exists yet: propose one (smallest option first, e.g. a `publications` array in resume.ts rendered on the home page) and ask before building it | — |
| award / certification | `certifications` in `src/data/resume.ts` | — |
| all | — | line in `wins.md` for each sourced number; CV bullets in `../Resume/gagan-cv.md` and `.tex`; LinkedIn drafts in the record |

## 3. Draft
- Write the site text, CV bullets and LinkedIn text into the record's "Drafts" section first, so he can edit wording in one place.
- Match the existing voice: plain full sentences, British spelling, every number sourced, frame for the AI Engineer target, no superlatives.
- Use only numbers that have a Sources row. Never round, upgrade or combine figures.

## 4. Apply locally and prove it
- Back up is git: confirm `git status` is clean for the files you touch, or stop and ask.
- Edit the data files. Run `npx tsc --noEmit -p .`, `npm run lint`, `npm run check:portfolio`. Lint had 7 errors before this system existed (CommandPalette, CountUp, Diary, Sidebar, ThemeToggle, as of 2026-12-03): pass means no new errors in files you touched.
- Start the preview (`portfolio-dev` in .claude/launch.json), open the new page or section, confirm the text renders, take a screenshot.

## 5. The approval gate — never skip
- Show: the `git diff --stat`, the full diff of data files, the screenshot, and the LinkedIn text.
- Ask once: approve, change wording, or drop. Do not commit or push before a clear yes in chat.
- On yes: commit (message names the record id) and push. Pushing to `main` **is** the deploy: Vercel builds from GitHub (`Gunner28/portfolio`, production branch `main`). Do not also run `vercel deploy`: it makes a duplicate build and uploads uncommitted files. Prove it: poll `curl -s https://portfolio-kappa-teal-68.vercel.app/<path>` every 10 s for up to 5 minutes until it contains the new text; if it never does, check `npx --yes vercel@latest ls --environment production`. Then set the record's `status: published`, `published: <date>`, `targets: [...]` and add a Change log line.
- CV: edit `gagan-cv.md` and `.tex` only after the same yes; he compiles the .tex in Overleaf himself.
- LinkedIn: never post or edit his profile. Hand him the drafted text and tell him which section to paste it into.

## 6. Report
Headline first: what went live and where (URL path), the counts (entries added, bullets, wins lines), anything left TO FILL, and the check:portfolio result before and after.
