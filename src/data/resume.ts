export const profile = {
  name: "Gagan Purushotham",
  headline: "AI Engineer", // target role; one title reads cleaner than a list
  // Pitch names only work shown on this site; each project page carries its sources.
  pitch: "I build AI systems and measure them: an eight-agent software team, a retrieval assistant that cites its sources, a person tracker scored on a public benchmark.",
  location: "Melbourne, Australia",
  email: "gaganutham.28@gmail.com",
  linkedin: "https://www.linkedin.com/in/gagan-purushotham-5a6478218/",
  github: "https://github.com/Gunner28",
  // Chosen by Gagan 2026-12-05 (draft A). Facts: degree from CV + chat; employers and "AI agents" from experience below.
  bio: "I'm an AI engineer with a Master of Data Science in Artificial Intelligence from La Trobe University. I build AI systems and then measure them against a public benchmark, a test suite or a set of test questions, and each project page shows how its numbers were measured. Before this I worked on computer vision at COMVIVA, security assessment at Practera, and automation with AI agents at Turtle Down Under.",
};

export const skills = [
  {
    group: "Machine Learning & AI",
    items: [
      "Deep Learning",
      "Neural Networks",
      "TensorFlow",
      "Scikit-learn",
      "Keras",
      "Computer Vision",
      "Naive Bayes",
      "Clustering",
      "Ensemble Learning",
      "KNN",
      "Supervised/Unsupervised Learning",
    ],
  },
  {
    group: "Data Analysis & Statistics",
    items: ["Python", "R", "Excel Analytics", "SAS Miner", "Hypothesis Testing", "Sampling Methods", "Spatial Analysis"],
  },
  {
    group: "Visualisation & BI",
    items: ["Tableau", "Power BI", "SAS Viya", "ggplot2", "SPSS"],
  },
  {
    group: "Libraries",
    items: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "OpenCV"],
  },
  {
    group: "Systems",
    items: ["Windows", "Linux"],
  },
  {
    group: "Other",
    items: ["Test & Learn Strategies", "User Research & Segmentation", "Problem Solving", "Reporting"],
  },
];

// Dates: Practera, La Trobe, VTU from Resume/gagan-cv.tex; Turtle Down Under (contract 25 May – 3 Aug 2026),
// COMVIVA and ICRIS Pareeksha given by Gagan in chat, 2026-12-04. COMVIVA 95% accuracy confirmed by Gagan 2026-12-05 (CV source agrees).
export const experience = [
  {
    title: "Data Science Intern",
    company: "Turtle Down Under",
    // ~% figures removed 2026-12-05: no measurement in the internship archive (Gagan agreed)
    period: "May 2026 – August 2026",
    location: "South Melbourne",
    bullets: [
      "Automated a client servicing system using AI agents and 5+ APIs, delivering pipelines, dashboards, and stakeholder reports.",
      "Collaborated with external consultants to design system architectures, workflow diagrams, and project timelines for customer experience planning.",
      "Aligned data workflows, reporting outputs, and automation across multiple client-facing processes.",
    ],
  },
  {
    title: "Cyber Security Consultant",
    company: "Practera",
    // ~% figures removed 2026-12-05: nothing in the Practera folder measures them (Gagan agreed)
    period: "November 2023 – January 2024",
    location: "Perth, WA",
    bullets: [
      "Assessed client security controls against ISO 27001, Essential Eight, and SOC 2, uncovering 10+ control gaps and prioritising remediation actions.",
      "Executed vulnerability assessments and penetration testing across 8+ environments, identifying critical weaknesses and reducing high-risk exposure.",
      "Collaborated with cross-functional teams to establish security measures across client-facing operations.",
    ],
  },
  {
    title: "Computer Vision Intern",
    company: "COMVIVA Technologies",
    // ~% figure removed 2026-12-05: no record measures it (Gagan agreed)
    period: "October 2021 – October 2022",
    location: "Bengaluru, India",
    bullets: [
      "Engineered an AI-powered semantic object detection system with CNNs and OpenCV, reaching 95% detection accuracy across test datasets and real-world image samples.",
      "Improved detection performance by 11% through code and data-processing prioritisation, accelerating model inference.",
      "Aligned 3 concurrent projects across the Consumer Value Solutions Unit.",
      "Compiled research data and authored 10+ analytical reports supporting model-development decisions.",
      "Presented findings to senior leadership through 5+ technical briefings, guiding model prioritisation.",
    ],
  },
  {
    title: "System Administrator",
    company: "ICRIS Pareeksha",
    // ~% figures removed 2026-12-05: no record measures them (Gagan agreed)
    period: "October 2019 – September 2021",
    location: "Bengaluru, India",
    bullets: [
      "Upgraded and optimised system infrastructure across hardware, networks, and peripherals, supporting 100+ users.",
      "Resolved technical issues across Windows, Linux, LAN, and WAN environments.",
      "Streamlined support workflows to shorten resolution times.",
      "Integrated network peripherals across the office network.",
    ],
  },
];

export const education = [
  {
    school: "La Trobe University",
    period: "November 2022 – July 2024",
    program: "Master of Data Science",
    field: "Artificial Intelligence",
  },
  {
    school: "Visvesvaraya Technological University",
    period: "August 2018 – August 2022",
    program: "Bachelor of Engineering",
    field: "Computer Science & Engineering",
  },
];

export const certifications = [
  {
    name: "Google AI for Professionals",
    issuer: "Google",
  },
];

// Projects moved to src/data/projects.ts — richer type, detail pages, archive.
