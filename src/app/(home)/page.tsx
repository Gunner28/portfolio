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

// "November 2023 – January 2024" -> "Nov 2023 – Jan 2024": fits the date column on one line
const shortPeriod = (p: string) => p.replace(/\b([A-Z][a-z]{2})[a-z]+/g, "$1");

// Dates as a library due-date stamp: brass ink box, slightly tilted, one line per date
function Stamp({ lines }: { lines: string[] }) {
  return (
    <div>
      <p className="inline-block -rotate-2 border-2 border-brass/70 px-2 py-1 text-center text-xs font-medium uppercase tracking-widest leading-snug text-brass">
        {lines.map((l) => (
          <span key={l} className="block">{l}</span>
        ))}
      </p>
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 flex flex-col gap-2">
      {items.map((b) => (
        <li key={b} className="text-sm text-foreground/80 leading-relaxed pl-4 relative before:content-['–'] before:absolute before:left-0 before:text-brass">
          {b}
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <div className="w-full py-16 lg:py-24 flex flex-col gap-28">
      <section id="about" className="scroll-mt-24">
        {/* Phone has no sidebar: give it the same headline */}
        <div className="lg:hidden mb-16">
          <p className="text-xl font-medium text-brass-bright">{profile.headline}</p>
          <p className="mt-3 text-base text-foreground/80 leading-relaxed">{profile.pitch}</p>
        </div>
        <SectionHeader title="About" />

        {/* Introduction as a library catalogue card: same parchment as /card, body text at the site's normal size */}
        <Reveal>
          <div className="parchment relative p-6 sm:p-8 shadow-xl border border-[#c2ab7f] text-[#3a2a16]">
            <div className="flex items-baseline justify-between gap-4">
              <p className="font-serif text-lg font-bold text-[#7a5c33]">006.3 PUR</p>
              <p className="text-xs uppercase tracking-widest text-[#7a5c33]">Catalogue card</p>
            </div>
            <p className="mt-3 font-serif text-xl font-bold text-[#2c1f10]">Purushotham, Gagan.</p>
            <p className="text-sm text-[#4a3822]">{profile.headline} / {profile.location}, 2026.</p>

            <div className="mt-5 h-px bg-[#c2ab7f]" />
            <p className="mt-4 text-xs uppercase tracking-widest text-[#7a5c33]">Summary</p>
            <p className="mt-1 text-sm leading-relaxed">{profile.bio}</p>

            <p className="mt-5 text-xs uppercase tracking-widest text-[#7a5c33]">Contents</p>
            <ul className="mt-1">
              {stats.map((s) => (
                <li key={s.label}>
                  <Link href={`/projects/${s.slug}`} className="group flex items-baseline gap-2 py-1 text-sm hover:text-[#7a5c33]">
                    <span>{s.label}</span>
                    <span aria-hidden className="flex-1 border-b border-dotted border-[#a8916b] translate-y-[-3px]" />
                    <span className="font-serif font-bold text-[#2c1f10] group-hover:text-[#7a5c33]">
                      {s.end.toFixed(s.decimals)}{s.suffix}
                    </span>
                    <span className="hidden sm:block w-40 shrink-0 text-right text-xs uppercase tracking-widest text-[#7a5c33] group-hover:underline">
                      {s.project}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-xs uppercase tracking-widest text-[#7a5c33]">Subjects</p>
            <p className="mt-1 text-sm">
              {capabilityAreas.map((c, n) => `${n + 1}. ${c.area}.`).join(" ")}
            </p>

            {/* Catalogue cards have a rod hole at the foot */}
            <span aria-hidden className="absolute bottom-3 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-background/80" />
          </div>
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
        <p className="-mt-6 mb-4 text-xs text-brass tracking-widest uppercase">Borrowing record</p>
        <div className="flex flex-col divide-y divide-wood-line border-y border-wood-line">
          {experience.map((job) => (
            <Reveal key={job.title + job.company}>
              <div className="grid sm:grid-cols-[8rem_1fr] gap-x-6 gap-y-3 py-8">
                <Stamp lines={shortPeriod(job.period).split(" – ")} />
                <div>
                  <h3 className="font-serif text-xl font-semibold text-foreground leading-snug">{job.title}</h3>
                  <p className="mt-0.5 text-sm">
                    <span className="font-medium text-brass-bright">{job.company}</span>
                    <span className="text-muted"> · {job.location}</span>
                  </p>
                  <Bullets items={job.bullets.slice(0, 3)} />
                  {job.bullets.length > 3 && (
                    <details className="group/more mt-2">
                      <summary className="cursor-pointer text-xs uppercase tracking-widest text-brass hover:text-brass-bright list-none">
                        <span className="group-open/more:hidden">+ {job.bullets.length - 3} more</span>
                        <span className="hidden group-open/more:inline">− Show less</span>
                      </summary>
                      <Bullets items={job.bullets.slice(3)} />
                    </details>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={80}>
          <h3 className="mt-14 mb-2 text-xs text-brass tracking-widest">EDUCATION &amp; CERTIFICATION</h3>
          <div className="flex flex-col divide-y divide-wood-line border-y border-wood-line">
            {education.map((edu) => (
              <div key={edu.school} className="grid sm:grid-cols-[8rem_1fr] gap-x-6 gap-y-1 py-5">
                <Stamp lines={shortPeriod(edu.period).split(" – ")} />
                <div>
                  <h4 className="font-serif text-lg font-semibold text-foreground leading-snug">{edu.program}, {edu.field}</h4>
                  <p className="mt-0.5 text-sm text-muted">{edu.school}</p>
                </div>
              </div>
            ))}
            {certifications.map((cert) => (
              <div key={cert.name} className="grid sm:grid-cols-[8rem_1fr] gap-x-6 gap-y-1 py-5">
                <Stamp lines={["Certified"]} />
                <div>
                  <h4 className="font-serif text-lg font-semibold text-foreground leading-snug">{cert.name}</h4>
                  <p className="mt-0.5 text-sm text-muted">{cert.issuer}</p>
                </div>
              </div>
            ))}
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
