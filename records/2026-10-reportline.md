---
id: 2026-10-reportline
type: project
status: ready
test: false
created: 2026-12-04
published: ""            # already live on the site since 2026-11-27 (projects.ts); this record backfills it
targets: []
---

# ReportLine: AI-Agent Team, Full SDLC

<!--
Backfill record: ReportLine was on the site before this records system existed.
Built by /portfolio-record on 2026-12-04 from the repository's PORTFOLIO.md and README,
with every figure re-checked against its source file the same day (see Sources).
Publishing it should change nothing on the site unless the wording is edited here first.
-->

## Facts
| Field | Answer |
|---|---|
| Organisation / venue | None: own project, prepared as a seminar case study |
| Role | Project lead: directed 8 role-based AI agents (Claude Code), approved every phase |
| Location | Melbourne (own computer) |
| Start date | 2026-10-20 |
| End date (or "ongoing") | ongoing: last change 2026-11-13; v2 release waits on safety-wording sign-off |
| Status | in-progress |
| Who it was for | A fictional hospital network in Bengaluru (brief in `docs/00-brief.md`); seminar audience |
| Public link (repo, paper, demo) | none |
| Repository visibility | private (github.com/Gunner28/reportline), kept private by choice 2026-12-03 |
| Repository path on this Mac | /Users/apple/Documents/Repositories/reportline-kit/reportline (already in `scripts/projects-local.json`) |
| Featured on home page? | yes |
| Changes headline / target role? | no (stays AI Engineer) |

## In my own words
- Status: "Keep in-progress"
- Anything new since 27 Nov: "Nothing new"
- Featured: "Yes, keep featured"
- Everything else was read from the repository and confirmed by not being changed.

## What I did
Ran the project the way a software company runs one, with every role an AI agent and every decision mine. Eight agents: product analyst, architect, developer, QA engineer, security reviewer, clinical reviewer, technical writer, product strategist. A lead session handed out one phase at a time and checked each result by script; nothing moved on without my approval at a written gate. Each phase ended in a reviewed document.
- v1: one HTML file, no server. Full ten-phase SDLC from research to release.
- v2: local FastAPI + SQLite on 127.0.0.1 only, Tesseract OCR with typed human confirmation, all clinical logic in one server-side reader, parity test against v1.
- v3: front-end and UI/UX: dashboard, design tokens, light/dark themes, glass style chosen through a SWOT analysis.
- Prepared it as the case study for a seminar on software engineering practice.

## Results and numbers
- 8 agents; 10 phases; 30 review files.
- 9 user stories and 43 acceptance criteria; v1 passed 46 of 46 in Chrome and 46 of 46 in Firefox after 11 fixes.
- 7 threats in the threat model.
- v2: 130 requirements, 117 tested by script, 13 manual; 572 Python tests and 128 page unit tests pass; Firefox 308 of 312 checks, 4 not runnable, 0 failed.
- Clinical review caught `19O` (letter O) being readable as 190; unreadable values are now marked "needs review", never guessed.

## Tools and stack
Claude Code, AI Agents, Python, FastAPI, SQLite, TypeScript, Vite, Tesseract OCR, UI/UX

## Honest limits
- All data is fictional; never used with real patients.
- v1 user testing used simulated testers, not real doctors.
- v2 release blocked until named people sign off the safety wording.
- Does not diagnose or advise treatment, by design.

## Sources
All paths are inside the ReportLine repository. Checked 2026-12-04.
| Figure | Where it comes from (file, line, command, letter, URL) |
|---|---|
| 8 agents | `.claude/agents/` (8 files, counted with `ls`) |
| 10 phases | `docs/STATUS.md` |
| 30 review files | `docs/reviews/` (30 files, counted with `ls`) |
| 9 stories, 43 criteria | `docs/02-requirements.md` (via `docs/STATUS.md`) |
| 46 of 46 Chrome, 46 of 46 Firefox | `docs/05-test-report.md` lines 17–18 |
| 11 fixes | `docs/07-fix-log.md` section 2, rows F1–F11; line 10 "All eleven fixes built" |
| 7 threats | `docs/03-design.md`, T1–T7 |
| 130 requirements, 117 auto, 13 manual | `docs/13-v2-release-notes.md` lines 40–42 |
| 572 Python, 128 page unit tests | `docs/13-v2-release-notes.md` lines 26–27 |
| Firefox 308 of 312, 4 not runnable, 0 failed | `docs/13-v2-release-notes.md` line 29 |
| Dates 2026-10-20 to 2026-11-13 | `git log`: first and last commits (58 commits) |

## Drafts (written by /portfolio-publish, edited by the user before approval)
### Site blurb
Unchanged: live text in `src/data/projects.ts` (slug `reportline`) already matches this record.
### Site description / experience bullets
Unchanged: same entry, 4 description paragraphs and 6 highlights.
### CV bullets
Unchanged: `../Resume/gagan-cv.md` lines 58–64 (4 bullets) and `gagan-cv.tex` already carry it.
### LinkedIn (paste by hand)
- Headline change, if any: none.
- Section and entry text: Profile → Add profile section → Projects.
  - Name: ReportLine: AI-Agent Team, Full SDLC
  - Start date: Oct 2026 · tick "I am currently working on this project"
  - Skills: Claude Code, AI Agents, Python, FastAPI, SQLite, Tesseract OCR, UI/UX
  - Description:
    A privacy-first tool that turns lab reports from different laboratories into one timeline per test. I ran it the way a software company runs a project, except that every role was an AI agent: I directed 8 agents (product analyst, architect, developer, QA engineer, security reviewer, clinical reviewer, technical writer, product strategist) through a 10-phase software development life cycle and approved every phase at a written gate.
    Version one passed 46 of 46 acceptance criteria in Chrome and Firefox after 11 tracked fixes. Version two grew to 130 written requirements: a local FastAPI and SQLite app with OCR and typed human confirmation, where nothing leaves the computer; 572 Python tests and 128 page tests pass. Version three redesigned the dashboard UI/UX, choosing its style through a SWOT analysis.
    All data is fictional; it has not been used with real patients. Repository private, available on request.
- Optional post: none drafted. Write one only if you want to announce it; the project is not new.

## Change log
- 2026-12-04: created by /portfolio-record as a backfill of the live site entry; figures re-checked against sources
