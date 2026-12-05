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
  proof?: { value: string; label: string }[]; // 2-3 headline figures for the home card; each must appear in highlights
  github?: string;
  repoPrivate?: boolean; // repository exists but is private: the page says so instead of linking
  link?: string; // live demo, if any
  writeup?: string; // external article/report, if any
  image?: { src: string; alt: string; width: number; height: number }; // screenshot in public/projects/, shown on the project page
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
 * ── Open verification items (updated 2026-11-27) ────────────────────
 * Nothing below is invented; these are genuine source conflicts/gaps.
 *
 *  1. RESOLVED 2026-12-05 — Gagan gave COMVIVA as Oct 2021 – Oct 2022 and
 *     ICRIS as Oct 2019 – Sep 2021, replacing the earlier "Oct 2019 – Oct
 *     2022" note. Human Detection: started 2021, picked back up 2026.
 *     CV source now carries the COMVIVA dates.
 *  2. Human Detection is VERIFIED and now BENCHMARKED — code reviewed,
 *     rebuilt, published at github.com/Gunner28/human-detection-pipeline,
 *     and scored on MOT17 by TrackEval. Every figure in its entry below
 *     comes from that repository's README; nothing is carried over from
 *     the pre-benchmark copy.
 *     Both detector backends are real, behind one interface. YOLOv8n
 *     (input <= 1280, confidence 0.25) produces the HEADLINE row. SSD
 *     MobileNet v3 (320 fixed, confidence 0.50) is the baseline, remains
 *     the DEFAULT in cli.py, and is the Apache-2.0 / no-PyTorch edge
 *     path. An earlier note here read "it is SSD MobileNet, NOT YOLO" —
 *     that is out of date, do not copy it forward. Separately,
 *     "TensorFlow" only ever described the frozen-graph FORMAT that
 *     OpenCV's DNN module reads, never a runtime dependency; the CV's
 *     "YOLO and TensorFlow-based" line should still be corrected on that
 *     point.
 *  3. Pest Detection: DEMOTED to featured: false on 2026-11-27, so it
 *     now appears only in /archive. Reasons: it remains an unverified
 *     placeholder written from CV copy alone, its github field pointed at
 *     the profile root rather than a repository (cleared 2026-12-04), and its "75,000 pest
 *     images" figure conflicts with the CV, which says "75,000 pest
 *     species" — almost certainly meaning 75,000 images across N
 *     species. Written below as images. CONFIRM, then re-feature. Its
 *     copy was deliberately left untouched. No accuracy figure appears
 *     in the current CV (an earlier draft said ~88%), so none is claimed.
 *  4. RAG assistant: end-to-end answer latency, answer accuracy, and
 *     throughput are NOT established — the live generation call has
 *     never been run (blocked on a Gemini API key). Retrieval metrics
 *     ARE measured and safe to cite. Do not invent the others.
 *  5. ReportLine: github.com/Gunner28/reportline returned 404 when
 *     checked on 2026-11-27, so the entry carries github: "" and the
 *     site renders no link rather than a dead one. Fill it in once the
 *     repository is public.
 *
 * Removed 2026-08-11: "Payroll Management System" and "Semantic Object
 * Detection System", to focus the portfolio on AI engineering. Both are
 * recoverable from git history (commit prior to this change).
 * ────────────────────────────────────────────────────────────────────
 */
export const projects: Project[] = [
  // Repository github.com/Gunner28/reportline is private by choice (decided 2026-12-03): no link, page says "Private repository".
  {
    slug: "reportline",
    name: "ReportLine: Lab Results on One Timeline, Built by an 8-Agent AI Team",
    year: "2026",
    status: "in-progress",
    featured: true,
    blurb:
      "A privacy-first tool that turns lab reports from different laboratories into one timeline per test, built by a team of eight AI agents that I directed through every phase of the software development life cycle, from research to release and two further versions. Fictional patient data only.",
    description: [
      "A physician looking at one patient's blood tests often holds reports from three laboratories, each printing test names, units and dates differently. ReportLine puts each test on one timeline, keeps every printed value beside any converted one, and marks values against the lab's own printed range. From the first day it was settled what it never does: diagnose or advise treatment. All data is fictional — ReportLine has not been used with real patients.",
      "The project ran from 20 October to 13 November 2026, the way a software company runs one, except that every role was an AI agent (Claude Code): product analyst, architect, developer, QA engineer, security reviewer, clinical reviewer, technical writer and product strategist. A lead session handed out one phase at a time and checked each result by script; nothing moved on without my approval at a written gate. Each phase ended in a reviewed document — thirty review files in docs/reviews/ — so any session could pick up the work.",
      "Version one was a single HTML file with no server. Version two widened the scope to a local FastAPI and SQLite app that listens on 127.0.0.1 only, reads photos of paper reports with Tesseract, keeps all clinical logic in one reader on the server, and sends nothing off the computer. A photo row reaches the timeline only after a person types what the image shows and it matches exactly, and a parity test proves the new reader gives the same answers as version one. Version three was front-end and UI/UX design: a dashboard with design tokens, light and dark themes, and a glass style chosen through a SWOT analysis.",
      "Version two's release is deliberately blocked until named people sign off the safety wording; the release notes say so plainly. The project became the case study for a seminar on software engineering practice, presented alongside a lecture on the SDLC, Agile, Scrum, Kanban and Lean.",
    ],
    highlights: [
      "Directed eight role-based AI agents — product analyst, architect, developer, QA engineer, security reviewer, clinical reviewer, technical writer and product strategist — through a full ten-phase SDLC, approving every phase at a written gate.",
      "Turned the brief into 9 user stories and 43 yes/no acceptance criteria; version one passed 46 of 46 criteria in Chrome and 46 of 46 in Firefox after 11 tracked fixes.",
      "Expanded to 130 written requirements for version two — local FastAPI/SQLite server, OCR with typed human confirmation, all clinical logic in one server-side reader — with 572 Python tests and 128 page unit tests passing.",
      "Held version two's browser gate: a full pass in Chrome, and 308 of 312 checks in Firefox with 4 unable to run and 0 failing; 117 of the 130 requirements are tested by script.",
      "Caught a safety risk through clinical review: a misprinted 19O could read as 190, so unreadable values are marked 'needs review' with a reason, never guessed.",
      "Redesigned the dashboard UI/UX with design tokens and automated contrast tests, choosing the visual style through a SWOT decision.",
    ],
    stack: ["Claude Code", "Python", "FastAPI", "SQLite", "TypeScript", "Vite", "Tesseract OCR"],
    proof: [{ value: "46/46", label: "acceptance criteria, Chrome and Firefox" }, { value: "572", label: "Python tests passing (v2)" }, { value: "8", label: "AI agents directed" }],
    github: "",
    repoPrivate: true,
    link: "",
  },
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
    proof: [{ value: "0.754", label: "MRR" }, { value: "100%", label: "Hit Rate@5 on 8 golden questions" }, { value: "$0", label: "running cost" }],
    github: "https://github.com/Gunner28/rag-research-assistant",
    link: "",
  },
  {
    slug: "dev-pulse",
    name: "Dev-Pulse: Custom Mac Hardware Monitor",
    year: "2026",
    status: "shipped", // 0.2.0 released 2026-08-11 (CHANGELOG.md); Gagan, 2026-12-05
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
    proof: [{ value: "4", label: "bottleneck verdicts: GPU, CPU, memory, I/O" }, { value: "20", label: "tests" }],
    github: "https://github.com/Gunner28/dev-pulse",
    link: "",
  },
  {
    slug: "pest-detection",
    name: "AI-Powered Pest Detection",
    year: "2022",
    status: "shipped",
    featured: false,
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
    github: "", // was the profile root, not a repository (note 3 above); removed 2026-12-04
    link: "",
  },
  {
    slug: "human-detection-pipeline",
    name: "Human Detection Pipeline",
    year: "2021, 2026", // started 2021, picked back up 2026 (Gagan, 2026-12-05)
    status: "in-progress",
    featured: true,
    blurb:
      "Person detection and tracking in video, scored on the public MOT17 benchmark by TrackEval rather than asserted: HOTA 41.99, IDF1 50.32, MOTA 43.87, at 16.8 fps end to end on CPU. Two detector backends behind one interface, and a three-command path that lets anyone else reproduce the number.",
    description: [
      "Detect people in video, follow each person across frames, report where and when they appeared, and describe each person from the geometry of how they moved: how long they were in frame, which way they went, whether they stopped or walked through, how near they came, and who they were with. No faces, no demographics, no model. Built at Comviva for audience analysis in advertising, and since rebuilt around detection, tracking and evaluation that someone else can check. The original notebook — a frozen graph loaded through OpenCV's DNN module — is preserved unedited in the repository; everything measured here is the rebuild.",
      "The result is scored on the MOT17 train split: 7 sequences, 5,316 frames, 112,297 annotated pedestrian boxes, 546 distinct identities. Metrics are computed by TrackEval, the implementation behind the public MOTChallenge leaderboard, on the private-detections track. YOLOv8n at an input size of up to 1280 and confidence 0.25 gives HOTA 41.99, DetA 41.07, AssA 43.45, IDF1 50.32, MOTA 43.87 and MOTP 79.79 — recall 52.8% (59,342 of 112,297 ground-truth boxes) at 86.8% precision, running at 16.8 fps on CPU with detection and tracking together.",
      "The benchmark is reproducible by design, because a figure nobody else can regenerate is not evidence. A setup script fetches TrackEval pinned to a specific commit and patches the NumPy 2.0 removals that would otherwise kill every evaluation, then asserts that none remain and that the package imports. A separate verify_mot17.py proves the dataset download is intact — all sequence folders present, each frame count matching its seqinfo.ini, contiguous frame numbering, every ground-truth row parsing with in-range values, no track id twice in one frame — before any number from it is trusted. Then one scoring script runs the pipeline and scores it.",
      "Two detector backends sit behind one interface, so choosing one is a flag rather than a rewrite. SSD MobileNet v3 at a fixed 320 input and confidence 0.50 is the baseline and remains the default in the CLI: it runs through OpenCV's DNN module, which reads the TensorFlow frozen-graph format directly, so it deploys with neither TensorFlow nor PyTorch installed — Apache 2.0, and the edge path. It scores HOTA 15.62, IDF1 15.38, MOTA 3.47. YOLOv8n is the second backend and is what the headline row uses.",
      "Measurement earned its keep twice over. OpenCV's dnn_DetectionModel accepts an nmsThreshold that has no effect with this model — sweeping it from 0.6 down to 0.1 returns identical output at every value — so suppression is implemented directly, scoring candidate pairs on IoU and on containment, because a nested duplicate can sit 95% inside a larger box while scoring only 0.28 IoU. The benchmark then showed that same containment rule removing real people in crowds, since someone standing behind someone else is genuinely 70%+ contained by them. Disabling it raises DetA from 25.66 to 27.72 but drops AssA from 36.27 to 29.91, so it stays enabled — and MOTA alone, which structurally underweights association, would have called the change a win. HOTA's factorisation into detection and association accuracy is what made the trade-off visible and attributable.",
      "Stages 0 and 1 of the roadmap are complete. Detection and tracking are Stage 0, benchmarked above; Stage 1 turns each track into the attributes the application actually consumes — dwell seconds, meaning time present in frame, direction of travel, stopped or passing, distance band, and who the person was with — from trajectory geometry alone, with nothing trained, nothing labelled and nothing biometric. The target application is audience-adaptive screens for telecom retail and retail banking: a screen that responds to how many people are in front of it and how long they have been in frame, under a hard constraint that no individual is ever identified. Everything the system knows comes from the geometry of movement — no faces, no demographic inference, no cross-visit tracking, nothing retained between visits; frames are processed and discarded, and only counts and durations persist. That is a stronger position than a compromise: faces are special-category biometric data under UK and EU GDPR, and in a walk-in branch the required consent cannot be obtained, so the design a compliance officer in either sector can sign off is the only one that ships.",
    ],
    highlights: [
      "Scored the pipeline on the MOT17 train split — 7 sequences, 5,316 frames, 112,297 annotated pedestrian boxes, 546 identities — with metrics computed by TrackEval, the implementation behind the public MOTChallenge leaderboard.",
      "YOLOv8n (input up to 1280, confidence 0.25) on the private-detections track: HOTA 41.99, DetA 41.07, AssA 43.45, IDF1 50.32, MOTA 43.87, MOTP 79.79.",
      "Measured 52.8% recall (59,342 of 112,297 ground-truth boxes) at 86.8% precision, running 16.8 fps end to end on CPU.",
      "Carried the pipeline from the SSD MobileNet v3 baseline (320 fixed, confidence 0.50) at HOTA 15.62, IDF1 15.38 and MOTA 3.47 to the headline row, keeping both backends behind one interface — SSD stays the default and the Apache-2.0, no-PyTorch edge path.",
      "Made the benchmark reproducible in three commands: a pinned-and-patched TrackEval setup script, a verify_mot17.py integrity check over the dataset, and one scoring script.",
      "Measured the confound before trusting the unit: pixel path length tracked apparent size — how near a person stood to the camera — in all seven MOT17 sequences, r = +0.43 over 527 ground-truth tracks, falling to r = -0.20 once distance was expressed in body heights. Ground truth was used rather than detector output, so the figure measures the geometry and not the detector.",
      "Found that OpenCV's dnn_DetectionModel silently ignores its nmsThreshold with this model, and wrote suppression directly — scoring both IoU and containment, since one nested duplicate sat 95% inside a larger box at only 0.28 IoU.",
      "Used HOTA's detection/association split to attribute a change a single metric would have hidden: dropping containment suppression lifts DetA from 25.66 to 27.72 but costs AssA 36.27 to 29.91, so it stays on — MOTA alone would have scored it a win.",
      "Completed Stage 1: each track yields dwell seconds — time present in frame — direction of travel, stopped or passing, distance band, and — where the scene is uncrowded enough to judge it — who the person was with. All of it is trajectory geometry, calibrated per camera, with nothing trained, nothing labelled and nothing biometric.",
      "Caught the unit itself being wrong before it reached a result: measured in pixels, movement confounds how far someone walked with how close they stood to the camera, so distance is expressed using each subject's own box height as the ruler — a unit that holds as people move toward and away from the lens.",
      "Designed the downstream application to be GDPR-defensible by construction: audience-adaptive retail screens driven only by the geometry of movement — no faces, no demographic inference, no individual identification, nothing retained between visits.",
      "113 tests across suppression, tracking, counting geometry, motion estimation, attribute geometry and evaluation metrics, none requiring a weights download.",
    ],
    stack: ["Computer Vision", "OpenCV", "YOLOv8", "SSD MobileNet", "MOT17", "TrackEval", "Python", "Evaluation"],
    proof: [{ value: "41.99", label: "HOTA on MOT17 (TrackEval)" }, { value: "16.8 fps", label: "end to end on CPU" }, { value: "113", label: "tests" }],
    github: "https://github.com/Gunner28/human-detection-pipeline",
    link: "",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
