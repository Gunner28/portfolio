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
// Order: benchmark scores first, so the first thing read is engineering, not tooling.
const stats = [
  // Human Detection Pipeline: README.md results table (lines 30-31), TrackEval on MOT17 train split
  { end: 41.99, decimals: 2, suffix: "", label: "HOTA on MOT17 (TrackEval)", project: "Human Detection", slug: "human-detection-pipeline" },
  // RAG Research Assistant: README.md lines 98-100 (8 golden questions)
  { end: 0.754, decimals: 3, suffix: "", label: "Retrieval MRR (8 questions)", project: "RAG Assistant", slug: "rag-research-assistant" },
  // ReportLine: docs/13-v2-release-notes.md section 2
  { end: 572, decimals: 0, suffix: "", label: "Python tests passing", project: "ReportLine", slug: "reportline" },
  // ReportLine: docs/05-test-report.md lines 17-18
  { end: 46, decimals: 0, suffix: "/46", label: "Acceptance criteria passed", project: "ReportLine", slug: "reportline" },
];

// Skill areas proven by the featured projects: a project appears under an area
// only if its own stack lists one of the area's tools.
const capabilityAreas = [
  { area: "AI agents & LLM apps", tools: ["Claude Code", "RAG", "FAISS", "sentence-transformers", "Gemini API"] },
  { area: "Computer vision", tools: ["Computer Vision", "OpenCV", "YOLOv8", "SSD MobileNet", "MOT17", "Tesseract OCR"] },
  { area: "Measurement & evaluation", tools: ["Evaluation", "TrackEval", "Observability"] },
  { area: "Software & data engineering", tools: ["Python", "FastAPI", "SQLite", "SQLAlchemy", "Streamlit", "TypeScript", "Vite"] },
].map((c) => ({
  ...c,
  tools: c.tools.filter((t) => featuredProjects.some((p) => p.stack.includes(t))),
  projects: featuredProjects.filter((p) => p.stack.some((t) => c.tools.includes(t))),
}));

const extraPages = [
  { href: "/now", label: "Now", on: features.now },
  { href: "/notes", label: "Notes", on: features.notes },
  { href: "/bookshelf", label: "Bookshelf", on: features.bookshelf },
  { href: "/uses", label: "Uses", on: features.uses },
  { href: "/stats", label: "Stats", on: features.stats },
  { href: "/colophon", label: "Colophon", on: features.colophon },
  { href: "/card", label: "Library card", on: features.card },
];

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
                className="group bg-background px-2 py-4 sm:p-4 text-center hover:bg-card transition-colors"
              >
                <span className="block font-serif text-2xl sm:text-3xl font-bold text-brass-bright">
                  <CountUp end={s.end} decimals={s.decimals} suffix={s.suffix} />
                </span>
                <span className="mt-1 block text-sm text-muted leading-tight">{s.label}</span>
                <span className="mt-1 block text-xs tracking-widest text-brass/70 group-hover:text-brass uppercase">
                  {s.project}
                  {/* Arrow hidden on phones so the label fits one line; the whole tile is the link */}
                  <span className="hidden sm:inline">&nbsp;→</span>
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
          <h3 className="mt-12 text-xs text-brass tracking-widest mb-4">SKILLS, WITH THE PROOF</h3>
          <div className="flex flex-col divide-y divide-wood-line border-y border-wood-line">
            {capabilityAreas.map((c) => (
              <div key={c.area} className="grid sm:grid-cols-[1fr_1.4fr] gap-2 sm:gap-6 py-4">
                <div>
                  <p className="font-serif text-lg font-semibold text-foreground">{c.area}</p>
                  <p className="mt-1 text-xs text-foreground/70 leading-relaxed">{c.tools.join(" · ")}</p>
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
                  <span className="shrink-0 text-xs text-muted">{project.year}</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-2 text-xs uppercase tracking-widest">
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
                        <span className="mt-1 block text-sm text-muted leading-tight">{f.label}</span>
                      </div>
                    ))}
                  </div>
                )}
                <p className="mt-4 text-sm text-foreground/80 leading-relaxed">
                  {project.blurb}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.stack.map((tag) => (
                    <span key={tag} className="text-xs text-brass">
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="mt-4 inline-block text-xs text-brass group-hover:text-brass-bright transition-colors">
                  Read the full entry →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
        {features.archive && (
          <Link
            href="/archive"
            className="mt-8 inline-block text-xs uppercase tracking-widest text-brass hover:text-brass-bright transition-colors"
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
                <p className="text-xs text-muted mb-1">{job.period} · {job.location}</p>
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
              <h3 className="text-xs text-brass tracking-widest mb-2">EDUCATION</h3>
              <ul className="flex flex-col gap-3">
                {education.map((edu) => (
                  <li key={edu.school}>
                    <p className="text-sm text-foreground">{edu.program}</p>
                    <p className="text-xs text-muted">{edu.field} — {edu.school}</p>
                    <p className="text-xs text-muted">{edu.period}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs text-brass tracking-widest mb-2">CERTIFICATIONS</h3>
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
            <summary className="cursor-pointer text-xs uppercase tracking-widest text-brass hover:text-brass-bright transition-colors">
              Full skills list
            </summary>
            <div className="mt-6 flex flex-col gap-6">
              {skills.map((group) => (
                <div key={group.group}>
                  <h3 className="text-xs text-brass tracking-widest mb-2">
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

      <footer className="pb-16 text-xs text-muted flex flex-col gap-3">
        {/* Side pages stay reachable without taking a home-page section */}
        <nav aria-label="More pages" className="flex flex-wrap gap-x-4 gap-y-1 print:hidden">
          {extraPages.filter((p) => p.on).map((p) => (
            <Link key={p.href} href={p.href} className="text-brass hover:text-brass-bright transition-colors">
              {p.label}
            </Link>
          ))}
        </nav>
        <p>
          Designed &amp; built by {profile.name} · Last polished {site.lastPolished} · Press{" "}
          <kbd className="px-1.5 py-0.5 border border-wood-line text-brass">⌘K</kbd> for commands
        </p>
      </footer>
    </div>
  );
}
