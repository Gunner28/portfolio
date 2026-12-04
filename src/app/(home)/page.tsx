import Link from "next/link";
import {
  profile,
  skills,
  experience,
  education,
  certifications,
} from "@/data/resume";
import { featuredProjects } from "@/data/projects";
import { features, site } from "@/data/site";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";
import ContactActions from "@/components/ContactActions";

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-4 mb-10">
      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground whitespace-nowrap">
        {title}
      </h2>
      <span className="h-px flex-1 bg-wood-line" />
    </div>
  );
}

// Every tile is a measured figure with a source in its project's PORTFOLIO.md Sources table.
// No rounding: if a figure changes there, change it here.
const stats = [
  // ReportLine: .claude/agents/ (8 files)
  { end: 8, suffix: "", label: "AI agents directed", project: "ReportLine", slug: "reportline" },
  // ReportLine: docs/05-test-report.md lines 17-18
  { end: 46, suffix: "/46", label: "Acceptance criteria passed", project: "ReportLine", slug: "reportline" },
  // RAG Research Assistant: README.md lines 98-100 (8 golden questions)
  { end: 100, suffix: "%", label: "Retrieval Hit Rate@5 (8 questions)", project: "RAG Assistant", slug: "rag-research-assistant" },
  // Human Detection Pipeline: README.md line 24 (MOT17 train split)
  { end: 112297, suffix: "", label: "Boxes scored on MOT17", project: "Human Detection", slug: "human-detection-pipeline" },
];

// Skill areas proven by the featured projects: a project appears under an area
// only if its own stack lists one of the area's tools.
const capabilityAreas = [
  { area: "AI agents & LLM apps", tools: ["Claude Code", "AI Agents", "RAG", "FAISS", "sentence-transformers", "Gemini API"] },
  { area: "Computer vision", tools: ["Computer Vision", "OpenCV", "YOLOv8", "SSD MobileNet", "MOT17", "Tesseract OCR"] },
  { area: "Measurement & evaluation", tools: ["Evaluation", "TrackEval", "Observability"] },
  { area: "Software & data engineering", tools: ["Python", "FastAPI", "SQLite", "SQLAlchemy", "Streamlit", "TypeScript", "Vite"] },
].map((c) => ({
  ...c,
  tools: c.tools.filter((t) => featuredProjects.some((p) => p.stack.includes(t))),
  projects: featuredProjects.filter((p) => p.stack.some((t) => c.tools.includes(t))),
}));

export default function Home() {
  return (
    <div className="w-full py-16 lg:py-24 flex flex-col gap-28">
      <section id="about" className="scroll-mt-24">
        {/* Phone has no sidebar: give it the same headline */}
        <div className="lg:hidden mb-16">
          <p className="text-xl font-medium tracking-tight text-foreground/90">{profile.headline}</p>
          <p className="mt-3 text-base text-muted leading-relaxed">{profile.pitch}</p>
        </div>
        <SectionHeader title="About" />


        <Reveal delay={80}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-wood-line border border-wood-line">
            {stats.map((s) => (
              <Link
                key={s.label}
                href={`/projects/${s.slug}`}
                className="group bg-background p-4 text-center hover:bg-card transition-colors"
              >
                <span className="block font-serif text-2xl sm:text-3xl font-bold text-brass-bright">
                  <CountUp end={s.end} suffix={s.suffix} />
                </span>
                <span className="mt-1 block text-[11px] text-muted leading-tight">{s.label}</span>
                <span className="mt-1 block font-mono text-[10px] tracking-wider text-brass/70 group-hover:text-brass uppercase">
                  {s.project}&nbsp;→
                </span>
              </Link>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <p className="mt-10 text-base sm:text-lg leading-relaxed text-foreground/90">
            {profile.bio}
          </p>
        </Reveal>

        <Reveal delay={80}>
          <h3 className="mt-12 font-mono text-xs text-brass tracking-wider mb-4">SKILLS, WITH THE PROOF</h3>
          <div className="flex flex-col divide-y divide-wood-line border-y border-wood-line">
            {capabilityAreas.map((c) => (
              <div key={c.area} className="grid sm:grid-cols-[1fr_1.4fr] gap-2 sm:gap-6 py-4">
                <div>
                  <p className="font-serif text-lg font-semibold text-foreground">{c.area}</p>
                  <p className="mt-1 font-mono text-[11px] text-muted leading-relaxed">{c.tools.join(" · ")}</p>
                </div>
                <div className="flex flex-wrap content-start gap-2">
                  {c.projects.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/projects/${p.slug}`}
                      className="text-xs px-2.5 py-1 border border-wood-line text-brass hover:text-brass-bright hover:border-brass transition-colors"
                    >
                      {p.name.split(":")[0]} →
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section id="projects" className="scroll-mt-24 pb-8">
        <SectionHeader title="Projects" />
        <div className="flex flex-col gap-6">
          {featuredProjects.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 60}>
              <Link
                href={`/projects/${project.slug}`}
                className="group block border border-wood-line bg-card p-6 hover:border-brass hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-serif text-xl font-semibold text-foreground group-hover:text-brass-bright transition-colors">
                    {project.name}
                  </h3>
                  <span className="shrink-0 font-mono text-xs text-muted">{project.year}</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-2 font-mono text-[10px] uppercase tracking-wider">
                  <span className="border border-wood-line px-2 py-0.5 text-muted">
                    {project.status === "in-progress" ? "In progress" : project.status}
                  </span>
                  {project.github && (
                    <span className="border border-brass/50 px-2 py-0.5 text-brass">Open source</span>
                  )}
                  {!project.github && project.repoPrivate && (
                    <span className="border border-wood-line px-2 py-0.5 text-muted">Private repo</span>
                  )}
                </div>
                {project.proof && (
                  <div
                    className="mt-5 grid gap-px bg-wood-line border border-wood-line"
                    style={{ gridTemplateColumns: `repeat(${project.proof.length}, minmax(0, 1fr))` }}
                  >
                    {project.proof.map((f) => (
                      <div key={f.label} className="bg-background px-3 py-3">
                        <span className="block font-serif text-xl sm:text-2xl font-bold text-brass-bright">{f.value}</span>
                        <span className="mt-1 block text-[11px] text-muted leading-tight">{f.label}</span>
                      </div>
                    ))}
                  </div>
                )}
                <p className="mt-4 text-sm text-foreground/80 leading-relaxed">
                  {project.blurb}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.stack.map((tag) => (
                    <span key={tag} className="font-mono text-xs text-brass">
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="mt-4 inline-block font-mono text-xs text-brass group-hover:text-brass-bright transition-colors">
                  Read the full entry →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
        {features.archive && (
          <Link
            href="/archive"
            className="mt-8 inline-block font-mono text-xs uppercase tracking-[0.2em] text-brass hover:text-brass-bright transition-colors"
          >
            Browse the full catalogue →
          </Link>
        )}
      </section>

      <section id="experience" className="scroll-mt-24">
        <SectionHeader title="Experience" />
        <div className="flex flex-col">
          {experience.map((job, idx) => (
            <Reveal key={job.title + job.company} delay={idx * 60}>
              <div className="group relative border-l-2 border-wood-line hover:border-brass pl-6 pb-12 last:pb-0 transition-colors">
                <span className="absolute -left-[7px] top-1 w-3 h-3 rounded-full bg-panel border-2 border-wood-line group-hover:border-brass-bright transition-colors" />
                <p className="font-mono text-xs text-muted mb-1">{job.location}</p>
                <h3 className="font-serif text-xl font-semibold text-foreground">
                  {job.title} <span className="text-brass">@ {job.company}</span>
                </h3>
                <ul className="mt-3 flex flex-col gap-2">
                  {job.bullets.map((bullet, i) => (
                    <li key={i} className="text-sm text-foreground/80 leading-relaxed pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-muted">
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={80}>
          <div className="mt-16 grid sm:grid-cols-2 gap-6">
            <div>
              <h3 className="font-mono text-xs text-brass tracking-wider mb-2">EDUCATION</h3>
              <ul className="flex flex-col gap-3">
                {education.map((edu) => (
                  <li key={edu.school}>
                    <p className="text-sm text-foreground">{edu.program}</p>
                    <p className="text-xs text-muted">{edu.field} — {edu.school}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-xs text-brass tracking-wider mb-2">CERTIFICATIONS</h3>
              <ul className="flex flex-col gap-3">
                {certifications.map((cert) => (
                  <li key={cert.name}>
                    <p className="text-sm text-foreground">{cert.name}</p>
                    <p className="text-xs text-muted">{cert.issuer}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <details className="mt-10 border-t border-wood-line pt-6">
            <summary className="cursor-pointer font-mono text-xs uppercase tracking-[0.2em] text-brass hover:text-brass-bright transition-colors">
              Full skills list
            </summary>
            <div className="mt-6 flex flex-col gap-6">
              {skills.map((group) => (
                <div key={group.group}>
                  <h3 className="font-mono text-xs text-brass tracking-wider mb-2">
                    {group.group.toUpperCase()}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="text-xs px-2.5 py-1 border border-wood-line bg-card text-muted"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </details>
        </Reveal>
      </section>

      <section id="contact" className="scroll-mt-24">
        <SectionHeader title="Contact" />
        <Reveal>
          <div className="border border-brass/60 bg-card p-8 sm:p-10">
            <p className="font-serif text-2xl sm:text-3xl font-bold text-foreground leading-snug">
              Hiring for AI or data work? Let’s talk.
            </p>
            <p className="mt-3 text-sm text-muted leading-relaxed max-w-prose">
              The résumé has the full history; the project pages above have the evidence.
            </p>
            <ContactActions />
          </div>
        </Reveal>
      </section>

      {(features.now || features.bookshelf || features.notes) && (
        <section className="scroll-mt-24 print:hidden">
          <SectionHeader title="Elsewhere in the study" />
          <div className="grid sm:grid-cols-2 gap-px bg-wood-line border border-wood-line">
            {features.now && (
              <Link href="/now" className="group bg-background p-6 hover:bg-card transition-colors">
                <h3 className="font-serif text-lg font-semibold text-foreground group-hover:text-brass-bright transition-colors">
                  On the desk, now
                </h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  What&apos;s actually being worked on at the moment.
                </p>
              </Link>
            )}
            {features.bookshelf && (
              <Link href="/bookshelf" className="group bg-background p-6 hover:bg-card transition-colors">
                <h3 className="font-serif text-lg font-semibold text-foreground group-hover:text-brass-bright transition-colors">
                  The bookshelf
                </h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  Currently open, finished, and queued — with margin notes.
                </p>
              </Link>
            )}
            {features.notes && (
              <Link href="/notes" className="group bg-background p-6 hover:bg-card transition-colors">
                <h3 className="font-serif text-lg font-semibold text-foreground group-hover:text-brass-bright transition-colors">
                  Field notes
                </h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  Writing from the study.
                </p>
              </Link>
            )}
            {features.uses && (
              <Link href="/uses" className="group bg-background p-6 hover:bg-card transition-colors">
                <h3 className="font-serif text-lg font-semibold text-foreground group-hover:text-brass-bright transition-colors">
                  The toolkit
                </h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  Hardware, software, and the daily instruments.
                </p>
              </Link>
            )}
            {features.stats && (
              <Link href="/stats" className="group bg-background p-6 hover:bg-card transition-colors">
                <h3 className="font-serif text-lg font-semibold text-foreground group-hover:text-brass-bright transition-colors">
                  The ledger
                </h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  The study, counted — live from its own records.
                </p>
              </Link>
            )}
            {features.colophon && (
              <Link href="/colophon" className="group bg-background p-6 hover:bg-card transition-colors">
                <h3 className="font-serif text-lg font-semibold text-foreground group-hover:text-brass-bright transition-colors">
                  Colophon
                </h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  Timber, type, pigment — how this place was built.
                </p>
              </Link>
            )}
            {features.card && (
              <Link href="/card" className="group bg-background p-6 hover:bg-card transition-colors">
                <h3 className="font-serif text-lg font-semibold text-foreground group-hover:text-brass-bright transition-colors">
                  Library card
                </h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  The reader&apos;s record — member since MMXXVI.
                </p>
              </Link>
            )}
          </div>
        </section>
      )}

      <footer className="pb-16 font-mono text-xs text-muted">
        Designed &amp; built by {profile.name} · Last polished {site.lastPolished} · Press{" "}
        <kbd className="px-1.5 py-0.5 border border-wood-line text-brass">⌘K</kbd> for commands
      </footer>
    </div>
  );
}
