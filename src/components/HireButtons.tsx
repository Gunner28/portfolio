import { profile } from "@/data/resume";

// The two actions a recruiter came for, one click each.
export default function HireButtons() {
  return (
    <div className="mt-6">
      <p className="flex items-center gap-2 font-mono text-xs text-muted">
        <span className="h-2 w-2 rounded-full bg-brass-bright animate-pulse" aria-hidden />
        {profile.availability}
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <a
          href={`mailto:${profile.email}`}
          className="font-mono text-xs uppercase tracking-[0.15em] bg-brass text-background hover:bg-brass-bright px-4 py-2.5 transition-colors"
        >
          Email me
        </a>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="font-mono text-xs uppercase tracking-[0.15em] text-brass hover:text-brass-bright border border-brass/60 hover:border-brass-bright px-4 py-2.5 transition-colors"
        >
          Résumé (PDF)
        </a>
      </div>
    </div>
  );
}
