# How to update the portfolio

Two commands, each run in a Claude Code session whose folder is `~/Documents/Repositories/Portfolio`.

## 1. Record it (whenever something happens)
Type: `/portfolio-record`

- Claude asks what kind of thing it is (project, job/internship, paper/research, award/talk), then up to 3 questions at a time.
- Don't know an answer? Say so. It becomes `TO FILL`, never a guess.
- Done early? Say `skip all`.
- It worked if a new file appears here: `records/<start-month>-<name>.md`. Nothing on the site changes yet.
- Trying it out? Say "test". The file is marked as a test and can never be published.

## 2. Publish it (when you're ready for it to go live)
Type: `/portfolio-publish records/<file>.md`

- Claude drafts the site text, CV bullets and LinkedIn text into the record, edits the site locally and shows you a preview and the diff.
- **Nothing goes live until you say yes.** On yes it commits, pushes, deploys to Vercel and fetches the live page to prove the new text is there.
- It worked if the reply ends with the live link and "found on live page".
- LinkedIn: Claude never touches it. Paste the text from the record's "LinkedIn" section yourself.

## Where things live
| What | Where |
|---|---|
| Records (one per achievement) | `records/` |
| Blank record | `records/_template.md` |
| Site projects | `src/data/projects.ts` |
| Jobs, certifications | `src/data/resume.ts` |
| Results log | `wins.md` |
| Health check | `npm run check:portfolio` |
| Live site | https://portfolio-kappa-teal-68.vercel.app |
