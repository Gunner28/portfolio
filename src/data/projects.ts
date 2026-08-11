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
 * ── Open verification items (updated 2026-08-11) ────────────────────
 * Nothing below is invented; these are genuine source conflicts/gaps.
 *
 *  1. Human Detection (COMVIVA): dates absent from the CV entirely.
 *     Marked year "2022", inferred from the VTU degree window
 *     (Aug 2018 – Aug 2022). CONFIRM.
 *  2. Human Detection + Pest Detection are placeholders pending source
 *     material — no code has been reviewed for either, and their GitHub
 *     links still point at the profile root. Their copy comes from the
 *     CV only. Do not treat their claims as verified.
 *  3. Pest detection: the CV says "75,000 pest species" — almost
 *     certainly means 75,000 images across N species. Written below as
 *     images. CONFIRM. No accuracy figure appears in the current CV
 *     (an earlier draft said ~88%), so none is claimed.
 *  4. RAG assistant: end-to-end answer latency, answer accuracy, and
 *     throughput are NOT established — the live generation call has
 *     never been run (blocked on a Gemini API key). Retrieval metrics
 *     ARE measured and safe to cite. Do not invent the others.
 *
 * Removed 2026-08-11: "Payroll Management System" and "Semantic Object
 * Detection System", to focus the portfolio on AI engineering. Both are
 * recoverable from git history (commit prior to this change).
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
      "The part that matters most is the evaluation harness. A RAG system is only as good as what it retrieves — if the right chunk misses the top-k, no amount of prompt engineering recovers the answer, because the model is being asked to reason from evidence it never received. Retrieval is also the half you can measure offline and for free, so it is measured: Hit Rate@k, MRR, and Recall@k against a golden question set, with a k-sweep that turns the retrieval-depth setting from a guess into a measured choice.",
      "The architecture is shaped around a cost decision. Embeddings run locally and free via sentence-transformers, so the only metered surface in the whole system is generation — and that is deliberately confined to one module behind a stable interface. When the paid Claude API needed replacing with Google Gemini's free tier, the swap touched essentially one file; ingestion, chunking, embeddings, the FAISS store, the Streamlit UI, and the CLI were all untouched. The interface held, proven rather than assumed.",
      "Usable two ways: a Streamlit web UI, or a CLI with add / ask / sources commands. Retrieval is proven end-to-end; the live generation call remains unverified pending an API key.",
    ],
    highlights: [
      "Built a retrieval evaluation harness measuring Hit Rate@k, MRR, and Recall@k against a golden question set — offline, deterministic, and costing no API calls.",
      "Measured retrieval at 100% Hit Rate@5 and 0.754 MRR across 8 golden questions on a 76-chunk index of the original RAG paper (arXiv 2005.11401).",
      "Used a k-sweep to turn the retrieval depth default into an empirical result: hit rate and MRR both plateau at k=5, so retrieving more chunks past that point spends context without adding signal.",
      "Cut running cost to $0 by isolating the paid surface: generation moved to Gemini's free tier while embeddings were already local and free.",
      "Provider swap (Claude → Gemini) proven to be a one-module change thanks to a backend-agnostic stream_answer() / answer() interface.",
      "24 tests that make no API call and load no embedding model, exploiting the store's lazy model loading so the suite runs without torch.",
      "FAISS flat inner-product index (cosine over normalised vectors) with multi-format ingestion — HTML, PDF, and the arXiv API.",
      "Model ID pinned to a known-stable gemini-2.0-flash with an env-var override, after a docs source was caught hallucinating both a model ID and an SDK method.",
    ],
    stack: ["Python", "RAG", "FAISS", "sentence-transformers", "Gemini API", "Evaluation"],
    github: "https://github.com/Gunner28/rag-research-assistant",
    link: "",
  },
  {
    slug: "dev-pulse",
    name: "Dev-Pulse: Custom Mac Hardware Monitor",
    year: "2026",
    status: "in-progress",
    featured: true,
    blurb:
      "Apple Silicon telemetry for machine-learning workloads. Bracket a training run and it answers the question you actually have afterwards: what was holding it back — the GPU, the CPU, memory, or I/O — with the evidence behind the verdict.",
    description: [
      "Training on a laptop, the interesting failure is rarely that the model is wrong. It is that an expensive GPU sits at 12% while eight CPU cores thrash through JPEG decoding. That is invisible on a normal utilisation graph unless you already know to look for the combination — high CPU and low GPU at the same moment. Dev-Pulse records that combination and names it.",
      "You bracket a run with a named workload session, and the sampler tags every measurement to it. Afterwards the analyser classifies the run as GPU-bound, CPU-bound, memory-bound, or waiting on I/O, and returns the evidence plus concrete next steps. The classifier is deliberately rule-based and traceable rather than clever: memory pressure is evaluated first, because a swapping machine makes CPU and GPU look busy when they are actually stalled.",
      "The rewrite was mostly about correctness and honesty. The original hardcoded the M2 Max core layout, so it silently averaged over the wrong number of cores on any other chip; core counts now come from the kernel. GPU sampling needs root, and the original returned 0% when it could not read the GPU — indistinguishable from a genuinely idle one. It now reports that it cannot measure, and the analysis lowers its confidence instead of concluding the GPU was idle.",
    ],
    highlights: [
      "Workload sessions tag telemetry to a named training run, turning raw samples into an answerable question about that run.",
      "Bottleneck classifier labels a run GPU-bound, CPU-bound, memory-bound, or I/O-bound, returning the evidence and targeted next steps — flagging a starved accelerator (high CPU, idle GPU) as the most common and most fixable failure.",
      "Replaced a hardcoded M2 Max core split with kernel-queried topology via sysctl; the original divisors were silently wrong on every other Apple chip.",
      "Made missing GPU data explicit rather than reporting a misleading 0%, so an unreadable GPU never looks like an idle one.",
      "Fixed a CPU total measured over a near-zero window, caused by calling psutil.cpu_percent() twice per loop.",
      "Added a retention sweep after the database reached 226,000 rows and 17 MB with nothing ever deleting a row — while never pruning samples belonging to a recorded run.",
      "Cut dashboard cost by replacing a full script re-run every second with a Streamlit fragment, and batched database writes instead of committing each sample.",
      "20 tests covering topology detection, bottleneck classification, session lifecycle, and retention.",
    ],
    stack: ["Python", "Observability", "SQLAlchemy", "Streamlit", "Apple Silicon"],
    github: "https://github.com/Gunner28/dev-pulse",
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
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
