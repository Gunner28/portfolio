---
name: portfolio-record
description: Interview Gagan about a new achievement (project, internship, job, contract, paper, research role, award, certification, talk) and save it as a record file in records/. Use when he says /portfolio-record, "add something to my portfolio", "new record", or describes something he did that should go on the site. Writes nothing to the site.
---

# portfolio-record — the interview

Output: one file, `records/<YYYY-MM>-<slug>.md`, built from `records/_template.md`. `YYYY-MM` is the month the event **started** (first commit, contract start, submission date), not the month it is recorded; `id` in the frontmatter matches the file name.
This skill never edits the site, CV, wins.md or LinkedIn. That is `/portfolio-publish`.

## Steps

1. **Type first, type only.** Ask with AskUserQuestion: what kind of record is it? Options: Project, Internship / job / contract, Paper / research, Award / certification / talk. Do not try to collect the title here. If he types into "Other", read it: if it names a type, use it; if it is a note (e.g. "test", "don't upload"), act on the note and ask the type again. The title is the first question of step 3.
   - **Test runs.** If he says test, hypothetical, dry run, example or "don't upload", set `test: true` in the frontmatter, start the title with `TEST — ` and name the file `records/<YYYY-MM>-test-<slug>.md`. A test record is never published.
2. **Check it is new.** `grep -ril "<title words>" records/ src/data/` — if a record already exists, say so and offer to update that record instead of making a second one. If it is **on the site but has no record** (it predates this system), make a **backfill** record: build it from the site entry and the repository, note "Backfill record" in the top comment and in `published:`, and tell him publishing it should change nothing on the site unless he edits the wording first.
3. **Ask the questions for that type, a few at a time** (AskUserQuestion for anything with fixed options, plain chat for free text). Ask at most 3 questions per message. End every batch with: "Or say 'skip all' to write the file now." On "skip all", mark every unanswered question `TO FILL` and go to step 6. Never ask what you can read yourself: if he names a repository, read its README, PORTFOLIO.md, CHANGELOG and `git log` and propose answers for him to confirm.
4. **Unknown stays unknown.** If he doesn't know, write `TO FILL` and move on. Never invent a date, number, title or link.
5. **Numbers need a source.** For every number he gives, ask where it comes from (file, report, letter, dashboard) and record it in Sources. A number with no source is kept in "In my own words" and marked `no source — not for publishing`.
6. **Write the file** from the template, `status: draft` (or `ready` if nothing is TO FILL). Keep his words in "In my own words" exactly as given; flag typos rather than fixing them silently.
7. **Read it back.** Show the Facts table and the list of TO FILL items, then end with: "Run `/portfolio-publish records/<file>` in a new session when ready."

## Question bank

Common to all types:
- Title as it should appear. Dates (start, end or ongoing). Public link. Repository public, private or none.
- What problem or goal was it about, and for whom?
- What did *you* do, versus the team, supervisor or AI agents?
- What came out of it: the result, the number, and where the number is written down?
- Tools and stack.
- What it is not (honest limits): unfinished parts, unverified claims, fictional data.
- Should it be featured on the home page? Does it change your headline or target role (currently AI Engineer)?

Project: repository path on this Mac (add it to `scripts/projects-local.json`), status (in-progress / shipped / archived), who it was for, versions or milestones.

Internship / job / contract: organisation, role title exactly as on the contract or letter, location, employment type, manager or team size, 3–5 things you delivered, which one you're proudest of.

Paper / research: full citation (authors in order, title, venue, year, DOI or arXiv link), status (in prep / submitted / accepted / published), your contribution, the main finding in one sentence, dataset and method. Note: the site has no Publications section yet; publish will propose one.

Award / certification / talk: issuer, date, credential ID or link, what it was for, audience size if a talk.

## Rules
- One record per event. Updates to an existing event go in its Change log, not a new file.
- Keep personal details (phone, address, salary, manager's contact) out of the record: the repository may become public.
