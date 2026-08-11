export type ProjectStatus = "shipped" | "in-progress" | "archived";

export type Project = {
  slug: string; // URL: /projects/<slug>
  name: string;
  year: string;
  status: ProjectStatus;
  featured: boolean; // featured = shown on the home page
  blurb: string; // one-paragraph card text
  description: string[]; // longform paragraphs for the detail page
  highlights: string[]; // bullet achievements for the detail page
  stack: string[];
  github?: string;
  link?: string; // live demo, if any
  writeup?: string; // external article/report, if any
};

/*
 * ── Adding a project ────────────────────────────────────────────────
 * Copy this template, fill it in, drop it into the array below.
 * The detail page, archive row, home card (if featured), sitemap
 * entry, and command-palette hit are all generated from it.
 *
 * {
 *   slug: "my-new-project",
 *   name: "My New Project",
 *   year: "2026",
 *   status: "in-progress",
 *   featured: true,
 *   blurb: "One tight paragraph for the card.",
 *   description: ["Longer paragraph one.", "Paragraph two."],
 *   highlights: ["Did X with Y, improving Z by N%."],
 *   stack: ["Python"],
 *   github: "https://github.com/Gunner28/my-new-project",
 *   link: "",
 * },
 * ────────────────────────────────────────────────────────────────────
 *
 * ── Open verification items (2026-08-11) ────────────────────────────
 * Flagged during the bulk import from the CV + RAG project export.
 * Nothing below is invented; these are genuine source conflicts/gaps.
 *
 *  1. COMVIVA dates absent from the CV entirely. The two COMVIVA
 *     projects below are marked year "2022", inferred from the VTU
 *     degree window (Aug 2018 – Aug 2022). CONFIRM before publishing.
 *  2. Semantic object detection accuracy: the CV says 95%, but
 *     src/data/resume.ts says 89%. The newer CV figure (95%) is used
 *     below. CONFIRM which is right.
 *  3. Pest detection: the CV says "75,000 pest species" — almost
 *     certainly means 75,000 images across N species. Written below as
 *     images. CONFIRM. No accuracy figure appears in the current CV
 *     (an earlier draft said ~88%), so none is claimed.
 *  4. GitHub links all point at the profile root — swap in real repo
 *     URLs. The RAG assistant has no repo yet (never initialised).
 *  5. RAG assistant: end-to-end answer latency, answer accuracy, and
 *     throughput are NOT established — the live generation call has
 *     never been run (blocked on a Gemini API key). Do not add figures
 *     for these.
 * ────────────────────────────────────────────────────────────────────
 */
export const projects: Project[] = [
  {
    slug: "rag-research-assistant",
    name: "RAG-Powered Research Assistant",
    year: "2026",
    status: "in-progress",
    featured: true,
    blurb:
      "A retrieval-augmented research assistant that answers questions grounded in your own corpus of web pages and arXiv papers, with inline citations back to the exact source chunks. Local embeddings, FAISS retrieval, and a generation backend swappable in a single file.",
    description: [
      "Ask a question, get an answer built only from sources you supplied — each claim carrying an inline [1]/[2] citation pointing back to the precise chunk it came from. The pipeline runs: add source → fetch text → chunk → embed locally → FAISS index, then ask → embed question → FAISS top-k → cited prompt → LLM → streamed answer with sources.",
      "The architecture is shaped around a cost decision. Embeddings run locally and free via sentence-transformers, so the only metered surface in the whole system is generation — and that is deliberately confined to one module behind a stable interface. When the paid Claude API needed replacing with Google Gemini's free tier, the swap touched essentially one file; ingestion, chunking, embeddings, the FAISS store, the Streamlit UI, and the CLI were all untouched. The interface held, proven rather than assumed.",
      "Usable two ways: a Streamlit web UI, or a CLI with add / ask / sources commands. Retrieval is proven end-to-end; the live generation call remains unverified pending an API key.",
    ],
    highlights: [
      "Indexed the original RAG paper (arXiv 2005.11401) into 76 chunks, with a representative query returning top-3 cosine scores of 0.62 / 0.61 / 0.55 and correctly surfacing the abstract.",
      "Cut running cost to $0 by isolating the paid surface: generation moved to Gemini's free tier while embeddings were already local and free.",
      "Provider swap (Claude → Gemini) proven to be a one-module change thanks to a backend-agnostic stream_answer() / answer() interface.",
      "Local embedding stack: sentence-transformers all-MiniLM-L6-v2, 384-dimensional, ~90 MB one-time model download, no API key required.",
      "FAISS flat inner-product index (cosine over normalised vectors), persisted to disk and survived the backend migration untouched.",
      "Multi-format ingestion: HTML via requests + BeautifulSoup, PDFs via pypdf, and arXiv papers via the arxiv API.",
      "Model ID pinned to a known-stable gemini-2.0-flash with an env-var override, after a docs source was caught hallucinating both a model ID and an SDK method.",
    ],
    stack: ["Python", "RAG", "FAISS", "sentence-transformers", "Gemini API", "Streamlit"],
    link: "",
  },
  {
    slug: "dev-pulse",
    name: "Dev-Pulse: Custom Mac Hardware Monitor",
    year: "2026",
    status: "in-progress",
    featured: true,
    blurb:
      "A real-time telemetry dashboard engineered to monitor Apple Silicon (M2 Max) performance — live CPU/GPU core tracking and process resource management, bridging AI theory and system-level engineering.",
    description: [
      "Dev-Pulse is a live hardware telemetry dashboard for Apple Silicon, built to answer a simple question: what is this machine actually doing right now? It samples CPU and GPU core utilisation, memory pressure, and per-process resource consumption in real time and renders them as a continuously updating dashboard.",
      "The prototype is built with Python and Streamlit, with a collector layer that polls macOS system interfaces and a presentation layer tuned for information density without clutter. It began as a tool for watching model-training runs strain the machine, and grew into a general system-observability project.",
    ],
    highlights: [
      "Live per-core CPU/GPU tracking on Apple Silicon (M2 Max) with process-level resource attribution.",
      "Streamlit dashboard architecture with a decoupled sampling layer, keeping UI latency low while polling continuously.",
      "Bridges AI theory and system-level engineering — built to observe model-training workloads in the wild.",
    ],
    stack: ["Python", "Streamlit", "macOS"],
    github: "https://github.com/Gunner28",
    link: "",
  },
  {
    slug: "pest-detection",
    name: "AI-Powered Pest Detection",
    year: "2022",
    status: "shipped",
    featured: true,
    blurb:
      "An agricultural computer-vision system trained on 75,000 pest images, distinguishing beneficial from harmful species and delivering AI-driven treatment recommendations for precision agriculture.",
    description: [
      "An end-to-end computer-vision system for agricultural pest management: classify what is in the field, decide whether it helps or harms the crop, and recommend a proportionate treatment. The model was trained on a corpus of 75,000 pest images spanning beneficial and harmful species, working from both still images and video.",
      "Beyond classification, the system delivers treatment recommendations calibrated to the detected species mix, replacing blanket spraying with targeted intervention — better for yield, cost, and the beneficial insects that blanket approaches kill off. The work translated computer-vision research into something usable in the field for sustainable agriculture.",
    ],
    highlights: [
      "Engineered a pest detection system trained on 75,000 pest images for classification from images and video.",
      "Achieved accurate identification of beneficial versus harmful species, improving agricultural decision-making.",
      "Delivered AI-driven treatment recommendations, enhancing crop protection and precision agriculture strategies.",
      "Applied computer vision, CNNs, and data processing to translate AI research into practical solutions for sustainable agriculture.",
    ],
    stack: ["Computer Vision", "CNNs", "Python", "TensorFlow"],
    github: "https://github.com/Gunner28",
    link: "",
  },
  {
    slug: "human-detection-yolo",
    name: "Human Detection Model (YOLO + TensorFlow)",
    year: "2022",
    status: "shipped",
    featured: true,
    blurb:
      "A YOLO and TensorFlow-based human detection model operating across image, video, and live webcam input, built during industry work and optimised to raise detection efficiency by 11%.",
    description: [
      "A human detection model built on YOLO and TensorFlow, designed to work across three input modes: static images, recorded video, and a live webcam feed. Handling all three meant the pipeline had to cope with varying frame rates and quality without separate code paths per source.",
      "The substantive engineering was in optimisation rather than initial training. Profiling the code and reordering data-processing priorities lifted detection efficiency by 11%, accelerating inference enough to make live webcam operation practical.",
    ],
    highlights: [
      "Developed a YOLO and TensorFlow-based human detection model consuming image, video, and webcam input.",
      "Increased detection model efficiency by 11% through code and data-processing optimisations, accelerating inference.",
      "Built during industry project work, with findings compiled into technical reports supporting model-development decisions.",
    ],
    stack: ["YOLO", "TensorFlow", "Computer Vision", "Python", "OpenCV"],
    github: "https://github.com/Gunner28",
    link: "",
  },
  {
    slug: "semantic-object-detection",
    name: "Semantic Object Detection System",
    year: "2022",
    status: "shipped",
    featured: false,
    blurb:
      "An AI-powered semantic object detection system built with CNNs and OpenCV, reaching 95% accuracy in testing, alongside a legacy computer-vision upgrade spanning 10,000+ images and videos.",
    description: [
      "A semantic object detection system built with convolutional neural networks and OpenCV, reaching 95% accuracy in testing. Semantic detection means going past bounding boxes to what the detected object actually is in context — a harder target than raw detection, and the reason accuracy at that level was worth reporting.",
      "The same engagement involved modernising a legacy computer-vision project covering more than 10,000 images and videos, improving its tracking and surveillance results. Work was carried out across the Consumer Value Solutions Unit, where aligning several concurrent projects improved delivery and reporting consistency, and findings were presented to senior leadership to inform technical planning.",
    ],
    highlights: [
      "Built an AI-powered semantic object detection system with CNNs and OpenCV, reaching 95% accuracy in testing.",
      "Upgraded a legacy computer vision project spanning 10,000+ images and videos, improving tracking and surveillance results.",
      "Aligned multiple projects across the Consumer Value Solutions Unit, improving delivery and reporting consistency.",
      "Compiled research data and authored technical reports on performance metrics, findings, and recommendations.",
      "Presented findings to senior leadership, informing strategic planning and technical reporting.",
    ],
    stack: ["CNNs", "OpenCV", "Computer Vision", "Python"],
    github: "https://github.com/Gunner28",
    link: "",
  },
  {
    slug: "payroll-system",
    name: "Payroll Management System",
    year: "2020",
    status: "shipped",
    featured: false,
    blurb:
      "A secure web-based payroll platform automating salary calculations, tax deductions, and leave adjustments, with role-based authentication, encrypted records, and reporting dashboards for HR.",
    description: [
      "A full payroll platform for routine HR operations: automated salary calculations, tax deductions, and leave adjustments, plus historical payroll and attendance retrieval for audits and compliance — all behind role-based access control with encryption over sensitive employee records.",
      "The security model was the point as much as the automation. Payroll data is among the most sensitive a company holds, so role-based authentication and data encryption were built in to safeguard employee records and meet data-privacy obligations. Reporting dashboards gave HR managers visibility into salary trends, overtime costs, and workforce budgeting that previously required manual spreadsheet work.",
    ],
    highlights: [
      "Designed and deployed a secure web-based payroll platform automating salary calculations, tax deductions, and leave adjustments, reducing manual effort.",
      "Implemented role-based authentication and data encryption to safeguard sensitive employee records and ensure data-privacy compliance.",
      "Built a centralised employee database enabling quick retrieval of historical payroll and attendance data for audits and compliance.",
      "Integrated reporting and analytics dashboards for HR managers to monitor salary trends, overtime costs, and workforce budgeting.",
    ],
    stack: ["Web", "Security", "Database", "SQL"],
    github: "https://github.com/Gunner28",
    link: "",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
