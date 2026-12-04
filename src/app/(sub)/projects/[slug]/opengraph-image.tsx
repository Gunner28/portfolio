import { ImageResponse } from "next/og";
import { getProject, projects } from "@/data/projects";

// Link-preview card per project: name plus its headline figures.
// Uses ImageResponse's built-in font (no font file in the repo).
export const alt = "Project by Gagan Purushotham, AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  const proof = project?.proof ?? [];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#17110a",
          color: "#ece0cb",
          padding: "56px 64px 0 64px",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, color: "#c99a4b", letterSpacing: 2 }}>
          GAGAN PURUSHOTHAM · AI ENGINEER
        </div>
        <div style={{ display: "flex", marginTop: 40, fontSize: 64, lineHeight: 1.1, maxWidth: 1000 }}>
          {project?.name ?? "Project"}
        </div>
        <div style={{ display: "flex", marginTop: "auto", marginBottom: 56, gap: 24 }}>
          {proof.map((f) => (
            <div
              key={f.label}
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                border: "1px solid #3a2a18",
                background: "#241a10",
                padding: "22px 24px",
              }}
            >
              <div style={{ display: "flex", fontSize: 56, color: "#e0b768" }}>{f.value}</div>
              <div style={{ display: "flex", marginTop: 8, fontSize: 22, color: "#a5907a" }}>{f.label}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", height: 10, background: "#c99a4b", margin: "0 -64px" }} />
      </div>
    ),
    size,
  );
}
