export type ProjectCategory = "ai-ml" | "fullstack-security" | "data-engineering";

export type ProjectVisualType =
  | "screenshot"
  | "biometric-pad"
  | "soc-monitor"
  | "ocr-rubric"
  | "satellite-diff"
  | "classroom-portal";

export interface ProjectCaseStudy {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  categoryLabel: string;
  featured: boolean;
  layout: "flagship-wide" | "split-editorial" | "compact-study";
  accent: "blue" | "violet" | "indigo" | "cyan";
  status: string;
  shortDescription: string;
  problemSolved: string;
  overview: string;
  features: string[];
  techStack: string[];
  architectureNodes: string[];
  githubUrl?: string;
  liveUrl?: string;
  downloadAppUrl?: string;
  downloadAppLabel?: string;
  image: string;
  visualType: ProjectVisualType;
  scopeNote?: string;
  contextBadge?: string;
}

export const projects: ProjectCaseStudy[] = [
  {
    slug: "liveshield-biometric-liveness",
    number: "01",
    title: "LiveShield AI",
    subtitle: "Biometric Face Liveness Detection & Anti-Spoofing",
    category: "ai-ml",
    categoryLabel: "AI / ML & Vision",
    featured: true,
    layout: "flagship-wide",
    accent: "violet",
    status: "Deployed",
    contextBadge: "HID Hackathon",
    shortDescription:
      "Real-time biometric presentation attack detection distinguishing genuine live users from printed photos, screen replays, video replays, and 3D masks.",
    problemSolved:
      "Standard face-recognition login flows are vulnerable to presentation attacks using printed photos or mobile screen replays; LiveShield layers spatial-frequency vision, temporal kinematics, and adaptive challenges.",
    overview:
      "Built for the HID Hackathon, LiveShield pairs a React/TypeScript frontend with a FastAPI Python AI engine combining 478-point MediaPipe facial landmarks, a 6-channel spatial-frequency PyTorch CNN with Squeeze-and-Excitation attention, 2D FFT Moiré analysis, and CSPRNG server-issued liveness challenges.",
    features: [
      "478-point 3D facial landmark tracking via MediaPipe FaceLandmarker & OpenCV YuNet",
      "6-channel spatial-frequency passive anti-spoofing CNN (LiveShieldAntiSpoofCNN)",
      "2D FFT log-spectrum forensic analysis for screen Moiré fringes and halftone dots",
      "Multi-frame temporal consistency engine detecting frozen or looped frame injection",
      "CSPRNG session-bound adaptive challenges (head pose, blink, target tracking)",
      "Protected 128-D facial template storage with SQLAlchemy",
    ],
    techStack: [
      "React",
      "TypeScript",
      "FastAPI",
      "Python",
      "OpenCV",
      "MediaPipe",
      "PyTorch",
      "SQLAlchemy",
    ],
    architectureNodes: [
      "478-pt Landmarks",
      "PyTorch + 2D FFT",
      "Temporal + CSPRNG",
      "Protected Embeddings",
    ],
    githubUrl: "https://github.com/melstonjaiselsequeira/LiveShield",
    liveUrl: "https://liveshield-k602.onrender.com",
    image: "/projects/liveshield.jpg",
    visualType: "screenshot",
  },
  {
    slug: "sentinel-guard-insider-threat",
    number: "02",
    title: "Sentinel Guard",
    subtitle: "Insider-Threat & Data-Access Monitoring Platform",
    category: "fullstack-security",
    categoryLabel: "Full-Stack & Security",
    featured: true,
    layout: "flagship-wide",
    accent: "blue",
    status: "Deployed",
    contextBadge: "Societe Generale Hackathon",
    shortDescription:
      "Full-stack SOC monitoring platform combining deterministic DLP rules, per-user behavioral baselines, and Isolation Forest anomaly detection.",
    problemSolved:
      "Perimeter firewalls cannot stop authorized internal accounts from exfiltrating sensitive records, while raw audit logs overwhelm SOC analysts with false positives lacking per-user context.",
    overview:
      "Sentinel Guard ingests CSV user access logs through a Flask + Pandas + scikit-learn backend, scores anomalous behavior against each employee's historical baseline, and surfaces structured triage workflows, risk charts, and exportable PDF incident reports in a React/Vite dashboard.",
    features: [
      "CSV activity-log ingestion with automated behavioral baseline calculation",
      "Hybrid detection engine: deterministic DLP rules + Isolation Forest anomaly scoring",
      "Bulk export (>10k rows), off-hours query, USB transfer, and cross-department checks",
      "Interactive SOC Alert Center built with React, Tailwind CSS, and Recharts",
      "Structured triage statuses (Open, Under Investigation, Escalated, Resolved, False Positive)",
      "One-click PDF incident report generation for forensic review",
    ],
    techStack: [
      "Python",
      "Flask",
      "SQLite",
      "React",
      "Vite",
      "Tailwind CSS",
      "Recharts",
      "Pandas",
      "scikit-learn",
    ],
    architectureNodes: [
      "CSV Log Ingest",
      "Rules + Baselines",
      "Isolation Forest",
      "SOC Dashboard & PDF",
    ],
    githubUrl: "https://github.com/melstonjaiselsequeira/Sentinel-Guard",
    liveUrl: "https://sentinel-guard-2z9x.onrender.com",
    image: "/projects/sentinel-guard.jpg",
    visualType: "screenshot",
  },
  {
    slug: "knowflow-evalai-studio",
    number: "03",
    title: "Knowflow (EvalAI Studio)",
    subtitle: "Explainable OCR & NLP Assignment Evaluation Assistant",
    category: "ai-ml",
    categoryLabel: "AI / ML & NLP",
    featured: true,
    layout: "split-editorial",
    accent: "violet",
    status: "Deployed · Streamlit App",
    contextBadge: "Human-in-the-Loop AI",
    shortDescription:
      "Transparent OCR and NLP grading assistant that evaluates descriptive student answer sheets against structured rubrics with faculty approval trails.",
    problemSolved:
      "Grading descriptive assignments at scale is slow and inconsistent, while opaque black-box similarity models cannot justify why marks were awarded or deducted.",
    overview:
      "Knowflow preprocesses uploaded answer-sheet images and PDFs with bilateral denoising and CLAHE contrast enhancement, extracts text via EasyOCR/Tesseract, evaluates rubric concepts with quoted student evidence, and preserves original AI vs. final faculty marks in SQLite.",
    features: [
      "Image preprocessing pipeline (grayscale, bilateral denoising, CLAHE enhancement)",
      "Dual OCR engine support (EasyOCR locally, Tesseract on low-RAM cloud)",
      "Structured field parsing with TF-IDF cosine similarity fallback for question matching",
      "Rubric-grounded explainable marks with direct quoted evidence and improvement feedback",
      "Human-in-the-loop faculty review, edit, approve, and reject audit log in SQLite",
      "Cohort performance analytics with official PDF reports and CSV grade exports",
    ],
    techStack: [
      "Python",
      "Streamlit",
      "OpenCV",
      "EasyOCR / Tesseract",
      "NLP",
      "TF-IDF",
      "SQLite",
    ],
    architectureNodes: [
      "CLAHE + OCR",
      "Field Parser",
      "Rubric Scorer",
      "Faculty Audit Trail",
    ],
    githubUrl: "https://github.com/melstonjaiselsequeira/Knowflow",
    liveUrl: "https://knowflow-studio.streamlit.app",
    image: "/projects/knowflow.jpg",
    visualType: "screenshot",
  },
  {
    slug: "terrawatch-ai",
    number: "04",
    title: "TerraWatch AI",
    subtitle: "Satellite Image Change-Detection Prototype",
    category: "ai-ml",
    categoryLabel: "AI / ML & Vision",
    featured: false,
    layout: "split-editorial",
    accent: "cyan",
    status: "Deployed",
    shortDescription:
      "Before-and-after satellite imagery comparison prototype producing pixel-threshold change overlays, changed-pixel metrics, and JSON/PDF summaries.",
    problemSolved:
      "Quickly spotting visual surface changes between two satellite captures of the same location requires canvas normalization and clear diff highlighting.",
    overview:
      "Built with FastAPI, Uvicorn, and a Vite frontend, TerraWatch AI resizes uploaded before/after images to a common canvas, applies pixel-level difference thresholding, generates highlighted overlays, and exports structured incident reports.",
    features: [
      "Before-and-after satellite image upload and common-canvas normalization",
      "Pixel-level difference computation and thresholded visual change overlay",
      "Automated changed-pixel percentage calculation",
      "Downloadable JSON and PDF incident summary reports",
      "FastAPI + Uvicorn backend API with interactive docs",
    ],
    techStack: ["Python", "FastAPI", "Uvicorn", "React", "Vite", "Image Processing"],
    architectureNodes: [
      "Before / After Pair",
      "Canvas Alignment",
      "Pixel Thresholding",
      "Overlay + JSON/PDF",
    ],
    githubUrl: "https://github.com/melstonjaiselsequeira/terrawatch",
    liveUrl: "https://terrawatch-sepia.vercel.app",
    image: "/projects/terrawatch.jpg",
    visualType: "screenshot",
    scopeNote:
      "Documented MVP scope: does not perform georeferencing, real-world area estimation, or automated cause classification.",
  },
  {
    slug: "resume-screening-job-matching",
    number: "05",
    title: "Resume Screening & Job Matching",
    subtitle: "NLP Skill Extraction & Candidate Ranking Engine",
    category: "ai-ml",
    categoryLabel: "AI / ML & NLP",
    featured: false,
    layout: "split-editorial",
    accent: "blue",
    status: "Deployed",
    shortDescription:
      "NLP-based screening application that parses PDF/DOCX resumes, extracts skills via spaCy, and ranks candidate profiles against job descriptions.",
    problemSolved:
      "Manual screening of multi-format resumes against technical job requirements is repetitive and inconsistent during high-volume hiring.",
    overview:
      "Built on a FastAPI backend with PyPDF2, python-docx, spaCy, and scikit-learn, the platform runs tokenization, stopword removal, lemmatization, and TF-IDF cosine similarity to produce ranked candidate match percentages stored in SQLite.",
    features: [
      "Multi-file PDF and DOCX resume upload and text extraction",
      "spaCy NLP preprocessing (tokenization, lemmatization, stopword removal)",
      "TF-IDF vectorization and Cosine Similarity match percentage scoring",
      "Automated candidate ranking against custom job descriptions",
      "FastAPI REST backend with SQLite persistence for processed runs",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "spaCy",
      "scikit-learn",
      "PyPDF2",
      "python-docx",
      "SQLite",
    ],
    architectureNodes: [
      "PDF / DOCX Upload",
      "spaCy NLP",
      "TF-IDF Cosine",
      "Ranked SQLite Log",
    ],
    githubUrl: "https://github.com/melstonjaiselsequeira/Resume-Screening",
    liveUrl: "https://resume-screening-xi.vercel.app",
    image: "/projects/resume-screening.jpg",
    visualType: "screenshot",
  },
  {
    slug: "expenseflow-tracker",
    number: "06",
    title: "ExpenseFlow",
    subtitle: "Full-Stack Personal Expense Tracker & Analytics",
    category: "fullstack-security",
    categoryLabel: "Full-Stack Web",
    featured: false,
    layout: "split-editorial",
    accent: "indigo",
    status: "Deployed on Render",
    shortDescription:
      "Clean full-stack expense management web application with CRUD workflows, filtering, interactive charts, and one-click CSV export.",
    problemSolved:
      "Tracking daily personal spending across categories without spreadsheet friction requires fast transaction entry, instant search, and portable exports.",
    overview:
      "ExpenseFlow uses Python, Flask, and SQLite to deliver reliable CRUD transaction management paired with category and date-range filtering, column sorting, spending breakdown visualizations, and downloadable CSV ledgers.",
    features: [
      "Complete create, read, update, and delete (CRUD) transaction workflows",
      "Category and date-range filtering with instant keyword search",
      "Interactive spending-trend and category-breakdown dashboard charts",
      "One-click CSV export for external spreadsheet workflows",
      "Persistent SQLite storage deployed live on Render",
    ],
    techStack: ["Python", "Flask", "SQLite", "HTML5", "CSS3", "JavaScript"],
    architectureNodes: [
      "Responsive UI",
      "Flask CRUD API",
      "SQLite Ledger",
      "Charts & CSV Export",
    ],
    liveUrl: "https://expense-tracker-wph9.onrender.com/",
    downloadAppUrl: "https://expenseflow-download.nmj-kompany.workers.dev/",
    downloadAppLabel: "Download App",
    image: "/projects/expenseflow.jpg",
    visualType: "screenshot",
    scopeNote:
      "Source repository is maintained privately; live production build is publicly deployed on Render.",
  },
  {
    slug: "obsera-health",
    number: "07",
    title: "OBSERA-Health",
    subtitle: "Maternal Health Risk Analysis & Geographic Explorer",
    category: "data-engineering",
    categoryLabel: "Data & AI/ML",
    featured: false,
    layout: "compact-study",
    accent: "violet",
    status: "Deployed · Streamlit",
    shortDescription:
      "Data-focused application for maternal health risk prediction and exploratory analysis across district- and state-level views.",
    problemSolved:
      "Understanding maternal health risk patterns requires combining predictive risk modeling with clear regional comparison views.",
    overview:
      "Developed using Python, Streamlit, and Pandas, OBSERA-Health enables interactive risk prediction alongside district-level and state-level geographic exploration of healthcare indicators.",
    features: [
      "Predictive maternal-health risk classification workflow",
      "District-level comparative indicator exploration",
      "State-level aggregate risk pattern breakdown",
      "Interactive Pandas-backed Streamlit analytics UI",
    ],
    techStack: ["Python", "Streamlit", "Pandas", "Machine Learning"],
    architectureNodes: [
      "Health Dataset",
      "Pandas Processing",
      "Risk Predictor",
      "District & State Views",
    ],
    githubUrl: "https://github.com/melstonjaiselsequeira/OBSERA-Health",
    liveUrl: "https://obsera-health.streamlit.app/",
    image: "/projects/obsera-health.jpg",
    visualType: "screenshot",
  },
  {
    slug: "preppanda-classroom",
    number: "08",
    title: "PrepPanda",
    subtitle: "Role-Based Academic Classroom & Study Companion",
    category: "fullstack-security",
    categoryLabel: "Full-Stack Web",
    featured: false,
    layout: "compact-study",
    accent: "indigo",
    status: "Deployed",
    shortDescription:
      "Teacher-and-student web platform for classroom group management, assignment submissions, notes sharing, timetables, and feedback.",
    problemSolved:
      "Small academic cohorts need a lightweight centralized workspace for distributing notes, tracking assignments, and managing timetables without heavy LMS overhead.",
    overview:
      "Built with PHP 8.2 and MySQL using environment-aware configuration, PrepPanda separates teacher and student dashboards with group join codes, file uploads, task submission grading, and structured feedback.",
    features: [
      "Separate Teacher and Student role dashboards with group join-code enrollment",
      "Assignment creation, editing, student uploads, and submission review",
      "Shared study notes repository and timetable scheduling",
      "Structured teacher-to-student feedback workflows",
      "Environment-variable MySQL configuration for local and hosted deployments",
    ],
    techStack: ["PHP 8.2", "MySQL", "HTML5", "CSS3", "JavaScript"],
    architectureNodes: [
      "Role Auth",
      "Group Codes",
      "Tasks & Notes",
      "MySQL Persistence",
    ],
    githubUrl: "https://github.com/melstonjaiselsequeira/PrepPanda",
    liveUrl: "https://preppanda.infinityfreeapp.com/",
    image: "/projects/preppanda.jpg",
    visualType: "screenshot",
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return projects.find((project) => project.slug === slug);
}
