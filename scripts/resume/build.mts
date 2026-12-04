// Builds public/resume.pdf from the site's own data, so the PDF can never tell a different story.
// Run: node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON scripts/resume/build.mts  (Node 22.18+; needs Google Chrome)
import { writeFileSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { profile, experience, education, certifications, skills } from "../../src/data/resume.ts";
import { featuredProjects } from "../../src/data/projects.ts";
import { site } from "../../src/data/site.ts";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..", "..");
const htmlPath = join(here, "resume.html");
const pdfPath = join(root, "public", "resume.pdf");
const chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const link = (url: string) => `<a href="${url}">${esc(bare(url))}</a>`;

// One page: first 3 bullets per role (site order), 2 for the oldest; soft-skill groups left to the site.
const bulletCap = (company: string) => (company === experience[experience.length - 1].company ? 2 : 3);
const skipGroups = ["Systems", "Other"];

// Tools proven by the featured projects, in first-seen order
const proven = [...new Set(featuredProjects.flatMap((p) => p.stack))];

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(profile.name)} — Résumé</title>
<style>
@page { size: A4; margin: 9mm 12mm; }
* { box-sizing: border-box; }
body { font: 8.8pt/1.28 "Helvetica Neue", Helvetica, Arial, sans-serif; color: #1c1712; margin: 0; }
a { color: inherit; text-decoration: none; }
h1 { font: 700 19pt Georgia, serif; margin: 0; }
.role { font: 600 11pt "Helvetica Neue", Helvetica, Arial, sans-serif; color: #7a5414; margin-left: 8px; }
.contact { margin-top: 3px; color: #55493c; font-size: 8.2pt; white-space: nowrap; }
h2 { font-size: 8.6pt; letter-spacing: 0.12em; text-transform: uppercase; color: #7a5414; border-bottom: 1px solid #d6d0c4; padding-bottom: 2px; margin: 7px 0 3px; }
.row { display: flex; justify-content: space-between; gap: 12px; }
.row b { font-weight: 600; }
.meta { color: #55493c; white-space: nowrap; }
ul { margin: 1px 0 3px; padding-left: 14px; }
li { margin: 0; }
.item { margin-bottom: 4px; break-inside: avoid; }
.proof { color: #55493c; }
p { margin: 0; }
</style></head><body>
<div class="row" style="align-items:baseline"><h1>${esc(profile.name)} <span class="role">${esc(profile.headline)}</span></h1><span class="meta">${esc(profile.location)}</span></div>
<div class="contact"><a href="mailto:${profile.email}">${esc(profile.email)}</a> · ${link(site.url)} · ${link(profile.github)} · ${link(profile.linkedin)}</div>

<h2>Summary</h2>
<p>${esc(profile.pitch)}</p>

<h2>Selected projects</h2>
${featuredProjects.map((p) => `<div class="item">
<div class="row"><span><b>${esc(p.name)}</b>${p.github ? ` · ${link(p.github)}` : p.repoPrivate ? " · private repository, available on request" : ""}</span><span class="meta">${esc(p.year)}</span></div>
<p>${esc(p.blurb)}</p>
${p.proof ? `<p class="proof">${p.proof.map((f) => `<b>${esc(f.value)}</b> ${esc(f.label)}`).join(" · ")}</p>` : ""}
</div>`).join("\n")}

<h2>Experience</h2>
${experience.map((j) => `<div class="item">
<div class="row"><span><b>${esc(j.title)}</b>, ${esc(j.company)} · ${esc(j.location)}</span><span class="meta">${esc(j.period)}</span></div>
<ul>${j.bullets.slice(0, bulletCap(j.company)).map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
</div>`).join("\n")}

<h2>Skills</h2>
<p><b>Used in the projects above:</b> ${esc(proven.join(", "))}</p>
${skills.filter((g) => !skipGroups.includes(g.group)).map((g) => ({ ...g, items: g.items.filter((i) => !proven.includes(i)) })).filter((g) => g.items.length).map((g) => `<p><b>${esc(g.group)}:</b> ${esc(g.items.join(", "))}</p>`).join("\n")}

<h2>Education &amp; certification</h2>
${education.map((e) => `<div class="row"><span><b>${esc(e.program)}</b>, ${esc(e.field)} · ${esc(e.school)}</span><span class="meta">${esc(e.period)}</span></div>`).join("\n")}
${certifications.map((c) => `<div class="row"><span><b>${esc(c.name)}</b> · ${esc(c.issuer)}</span></div>`).join("\n")}
</body></html>`;

writeFileSync(htmlPath, html);
execFileSync(chrome, ["--headless=new", "--no-pdf-header-footer", `--print-to-pdf=${pdfPath}`, `file://${htmlPath}`], { stdio: "ignore" });

// Self-check: every figure and date on the site must be in the HTML that made the PDF.
const must = [
  profile.headline, profile.email, bare(profile.linkedin),
  ...featuredProjects.flatMap((p) => (p.proof ?? []).map((f) => esc(f.value))),
  ...experience.map((j) => j.period), ...education.map((e) => e.period),
];
const missing = must.filter((m) => !html.includes(m));
if (missing.length) throw new Error(`resume.html is missing: ${missing.join(" | ")}`);
const pages = (readFileSync(pdfPath, "latin1").match(/\/Type\s*\/Page\b/g) ?? []).length;
console.log(`resume.pdf: ${pages} page(s), ${must.length} required strings present`);
if (pages !== 1) throw new Error(`résumé must be one page, got ${pages}`);
