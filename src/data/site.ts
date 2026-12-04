// Central site configuration. Flip a feature flag to false and its section,
// nav entry, palette command, and sitemap entry all disappear together.
export const site = {
  url: "https://portfolio-kappa-teal-68.vercel.app",
  title: "Gagan Purushotham — AI Engineer",
  description:
    "Portfolio of Gagan Purushotham — AI engineering, data science and computer vision projects, each with its measured results. Based in Melbourne, Australia.",
  // Build date: pages are static, so this is the day the live site was last deployed.
  lastPolished: new Date().toISOString().slice(0, 10),
};

export const features = {
  archive: true, // /archive — full project index table
  now: true, // /now — what I'm up to lately
  bookshelf: true, // /bookshelf — the study's reading shelf
  notes: false, // /notes — writing; flips on when the first note lands in writing.ts
  uses: true, // /uses — the toolkit
  stats: true, // /stats — the ledger, counted live from site data
  colophon: true, // /colophon — how the study was built
  card: true, // /card — the reader's library card
};
