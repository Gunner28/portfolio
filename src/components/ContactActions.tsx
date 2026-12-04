"use client";

import { profile } from "@/data/resume";
import { toast } from "@/lib/ui";

// Copy beats mailto for visitors whose browser has no mail app set up.
export default function ContactActions() {
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      toast("Email address copied");
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };
  const link = "font-mono text-xs uppercase tracking-[0.15em] text-brass hover:text-brass-bright border border-brass/60 hover:border-brass-bright px-4 py-2.5 transition-colors";
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {/* Buttons mean nothing on paper: print the address itself */}
      <p className="hidden print:block w-full font-mono text-sm text-foreground">{profile.email}</p>
      <button
        type="button"
        onClick={copy}
        className="font-mono text-xs uppercase tracking-[0.15em] bg-brass text-background hover:bg-brass-bright px-4 py-2.5 transition-colors"
      >
        Copy email
      </button>
      <a href={`mailto:${profile.email}`} className={link}>Write email</a>
      <a href={profile.linkedin} target="_blank" rel="noreferrer" className={link}>LinkedIn</a>
      <a href={profile.github} target="_blank" rel="noreferrer" className={link}>GitHub</a>
      <a href="/resume.pdf" target="_blank" rel="noreferrer" className={link}>Résumé (PDF)</a>
    </div>
  );
}
