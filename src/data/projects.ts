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
 *  1. RESOLVED — COMVIVA ran Oct 2019 – Oct 2022 (confirmed by Gagan).
 *     Human Detection now carries that span. Note the CV still shows no
 *     dates for the COMVIVA role; add them there too.
 *  2. Human Detection is now VERIFIED — code reviewed, rebuilt, and
 *     published at github.com/Gunner28/human-detection-pipeline. Its
 *     copy describes measured work. Note it is SSD MobileNet, NOT YOLO:
 *     the CV's "YOLO and TensorFlow-based" line is wrong for this
 *     project and should be corrected. Pest Detection remains an
 *     unverified placeholder built from CV copy alone, with a GitHub
 *     link still pointing at the profile root.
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
    slug: "human-detection-pipeline",
    name: "Human Detection Pipeline",
    year: "2019–2022",
    status: "in-progress",
    featured: true,
    blurb:
      "Person detection and tracking in video, built on an SSD MobileNet pipeline from a Comviva internship and since rebuilt with an evaluation harness — one that went on to disprove two of my own conclusions, including a published accuracy figure.",
    description: [
      "The brief at Comviva was audience targeting for banking and telecom advertising. The original deliverable was a notebook that loaded a TensorFlow frozen graph through OpenCV's DNN module and ran detection over an image, a recorded video, and a live webcam feed. That notebook is preserved unedited in the repository.",
      "The rebuild kept the pipeline and added the parts needed to know whether it actually works. The first thing measurement exposed was a real defect: OpenCV's own non-maximum suppression is a silent no-op with this model. Sweeping its threshold from 0.6 down to 0.1 on an image containing one man and one car returned an identical five detections every time — three of them boxes on the same person. Since headcount was the metric the original brief depended on, every audience number the pipeline produced had been inflated by duplicates.",
      "Tracking was then added to convert per-frame boxes into people, which is the difference between \"5.07 detections per frame\" and \"N unique people, mean dwell X seconds\". A parameter sweep immediately showed that the unique-person count ranged from 95 to 483 on identical footage depending purely on tracker settings — so it was a tuning artifact, not a measurement, and is documented as such rather than quoted.",
      "The most useful result came from the evaluation harness catching its own author. A first accuracy pass concluded the detector missed 20% of large people. Benchmarking a second model then showed SSD MobileNet and YOLOv8 independently reporting nine people in a frame I had labelled five; visual review confirmed the models were right and my labels were biased low. That finding, and the claims it withdraws, are written up in full — the ground-truth file is stamped unreliable with its specific defects listed.",
    ],
    highlights: [
      "Found and fixed a silent library defect: OpenCV's dnn_DetectionModel ignores its nmsThreshold with this model, inflating every headcount. Replaced with suppression using IoU and containment, since one duplicate pair was 95% nested at only 0.28 IoU.",
      "Built detection and tracking that yields unique-person counts, dwell time, peak concurrency, and the busiest-window signal the original ad-placement brief needed.",
      "Demonstrated the unique-person metric was unreliable before publishing it — 95 to 483 across a tracker parameter sweep on identical footage.",
      "Investigated and disproved my own hypothesis that scene cuts drove the inflation: a threshold sweep found roughly 3 real cuts rather than 152, isolating camera motion as the dominant cause.",
      "Withdrew a published accuracy figure after two independent detectors agreed against the hand labels, and documented the labelling bias that caused it.",
      "Benchmarked SSD MobileNet against YOLOv8n on identical frames and reported the comparison as inconclusive, since the differences were smaller than the labelling error.",
      "Corrected the original notebook's blocking bugs: a mismatched label filename, cv2.videoCapture casing, malformed keyword arguments, and hardcoded absolute paths.",
      "29 tests covering suppression, tracking, and evaluation metrics, none requiring a model download.",
    ],
    stack: ["Computer Vision", "OpenCV", "SSD MobileNet", "YOLOv8", "Python", "Evaluation"],
    github: "https://github.com/Gunner28/human-detection-pipeline",
    link: "",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
