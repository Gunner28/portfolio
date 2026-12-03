// Portfolio check: which projects need their card, site entry or CV entry updated.
// Run from the Portfolio folder:  node scripts/check-portfolio.mjs
// Reads only local files and local git history. Sends nothing anywhere.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const projectsTs = fs.readFileSync(path.join(ROOT, "src/data/projects.ts"), "utf8");
const local = JSON.parse(fs.readFileSync(path.join(ROOT, "scripts/projects-local.json"), "utf8"));
const cvPath = path.join(ROOT, "..", "Resume", "gagan-cv.md");
const cv = fs.existsSync(cvPath) ? fs.readFileSync(cvPath, "utf8") : "";

// One entry per slug, with its name and github field, read from projects.ts
const body = projectsTs.slice(projectsTs.indexOf("export const projects"));
const entries = [...body.matchAll(/slug:\s*"([^"]+)",\s*\n\s*name:\s*"([^"]+)"/g)].map(m => {
  const start = m.index, next = body.indexOf("slug:", start + 5);
  const chunk = body.slice(start, next < 0 ? undefined : next);
  const gh = (chunk.match(/github:\s*"([^"]*)"/) || [])[1];
  return { slug: m[1], name: m[2], github: gh, repoPrivate: /repoPrivate:\s*true/.test(chunk) };
});
const slugCount = (body.match(/^\s{4}slug:/gm) || []).length;
if (entries.length !== slugCount) { console.error(`Parse check failed: ${entries.length} entries read, ${slugCount} slugs in file`); process.exit(2); }

const lastCommit = dir => { try { return execFileSync("git", ["-C", dir, "log", "-1", "--format=%cs"], { encoding: "utf8" }).trim(); } catch { return null; } };
const rows = [];
let todo = 0;
for (const e of entries) {
  const issues = [];
  const dir = local[e.slug];
  if (dir === undefined) issues.push("not in scripts/projects-local.json");
  let cardDate = null, commit = null;
  if (dir) {
    if (!fs.existsSync(dir)) issues.push(`folder missing: ${dir}`);
    else {
      commit = lastCommit(dir);
      const card = path.join(dir, "PORTFOLIO.md");
      if (!fs.existsSync(card)) issues.push("no PORTFOLIO.md card (copy templates/PORTFOLIO-card.md)");
      else {
        const text = fs.readFileSync(card, "utf8");
        cardDate = (text.match(/Last updated:\s*(\d{4}-\d{2}-\d{2})/) || [])[1] || null;
        if (!cardDate) issues.push("card has no 'Last updated: YYYY-MM-DD' line");
        else if (commit && commit > cardDate) issues.push(`card older than last commit (${cardDate} < ${commit}): review it`);
        if (!/^## Sources/m.test(text)) issues.push("card has no Sources section");
      }
    }
  }
  if (!e.github && !e.repoPrivate) issues.push("no GitHub link on the site (fine if the repository is private)");
  else if (/github\.com\/Gunner28\/?$/.test(e.github)) issues.push("GitHub link points at the profile, not the repository");
  const firstWord = e.name.split(/[:(]/)[0].trim();
  if (!cv.includes(firstWord)) issues.push(`not in Resume/gagan-cv.md (looked for "${firstWord}")`);
  todo += issues.length;
  rows.push({ slug: e.slug, card: cardDate || "-", commit: commit || "-", issues });
}

console.log(`Portfolio check: ${entries.length} projects on the site\n`);
for (const r of rows) {
  console.log(`${r.issues.length ? "TODO" : "OK  "}  ${r.slug}   card ${r.card}, last commit ${r.commit}`);
  r.issues.forEach(i => console.log(`        - ${i}`));
}
console.log(`\n${todo} item(s) to look at.`);
