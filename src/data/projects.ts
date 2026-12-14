export type ProjectLayout = 'hero-wide' | 'split-left' | 'split-right' | 'editorial';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  status: 'Deployed' | 'Full-Stack Prototype' | 'Hackathon Prototype' | 'Prototype';
  accent: 'cobalt' | 'violet' | 'ember';
  layout: ProjectLayout;
  summary: string;
  overview: string;
  features: string[];
  technologies: string[];
  caveat?: string;
  image?: string;
  github?: string;
  demo?: string;
  architectureNodes: string[];
}

export const projects: ProjectItem[] = [
  {
    id: 'resume-screening',
    number: '01',
    title: 'Resume Screening & Job Matching',
    subtitle: 'NLP Skill Extraction & Candidate Ranking',
    category: 'NLP & Backend',
    status: 'Deployed',
    accent: 'cobalt',
    layout: 'hero-wide',
    summary:
      'An NLP-based application that extracts skills from resumes and compares candidate profiles against job requirements.',
    overview:
      'Built to streamline initial resume review by parsing uploaded documents with PyPDF2, extracting structured skills using spaCy, and applying scikit-learn matching and ranking logic over a FastAPI backend backed by SQLite.',
    features: [
      'Resume information extraction from PDF documents',
      'Automated skill identification via spaCy NLP pipelines',
      'Candidate-to-job profile comparison & similarity scoring',
      'Structured matching and candidate ranking logic',
      'FastAPI REST backend for fast asynchronous processing',
      'SQLite persistence for application records',
    ],
    technologies: ['Python', 'FastAPI', 'spaCy', 'scikit-learn', 'PyPDF2', 'SQLite'],
    image: '/projects/resume-screening.png',
    github: 'https://github.com/melstonjaiselsequeira/Resume-Screening',
    demo: 'https://resume-screening-xi.vercel.app',
    architectureNodes: ['PDF Upload', 'PyPDF2 + spaCy', 'scikit-learn Ranker', 'FastAPI + SQLite'],
  },
  {
    id: 'sentinel-guard',
    number: '02',
    title: 'Sentinel Guard',
    subtitle: 'Insider-Threat & Data-Access Monitoring',
    category: 'Security & Anomaly ML',
    status: 'Full-Stack Prototype',
    accent: 'violet',
    layout: 'split-left',
    summary:
      'A full-stack prototype that processes activity data from CSV files and highlights potentially anomalous data-access behaviour.',
    overview:
      'Combines deterministic rule-based checks, user behavioural baselines, and Isolation Forest anomaly detection inside a Flask + React/Vite analytics workspace to support security alert triage and incident documentation.',
    features: [
      'CSV activity-data ingestion pipeline',
      'Rule-based policy checks & behavioural baselines',
      'Isolation Forest anomaly detection with scikit-learn',
      'Interactive risk summary dashboard built with Recharts',
      'Alert filtering & structured investigation workflows',
      'Exportable PDF incident reports',
    ],
    technologies: [
      'Python',
      'Flask',
      'SQLite',
      'React',
      'Vite',
      'Tailwind CSS',
      'Recharts',
      'Pandas',
      'scikit-learn',
    ],
    github: 'https://github.com/melstonjaiselsequeira/Sentinel-Guard',
    demo: 'https://sentinel-guard-2z9x.onrender.com',
    architectureNodes: ['CSV Ingest', 'Rules + Baselines', 'Isolation Forest', 'Risk Dashboard & PDF'],
  },
  {
    id: 'liveshield',
    number: '03',
    title: 'LiveShield',
    subtitle: 'Biometric Liveness Detection & Authentication',
    category: 'Computer Vision & Auth',
    status: 'Hackathon Prototype',
    accent: 'ember',
    layout: 'split-right',
    summary:
      'A hackathon prototype for biometric liveness checks and face-authentication workflows combining a React/TypeScript frontend with a FastAPI AI service.',
    overview:
      'Explores multi-layered anti-spoofing verification using MediaPipe facial landmarks, OpenCV & PyTorch classification, temporal frame validation, interactive challenge flows, and protected face-embedding storage in SQLAlchemy.',
    features: [
      'Real-time facial landmark analysis with MediaPipe',
      'Anti-spoofing classification using OpenCV & PyTorch',
      'Temporal consistency checks across video frames',
      'Interactive challenge-based liveness verification',
      'Protected face-embedding storage via SQLAlchemy',
      'React + TypeScript client paired with FastAPI backend',
    ],
    technologies: [
      'React',
      'TypeScript',
      'FastAPI',
      'Python',
      'OpenCV',
      'MediaPipe',
      'PyTorch',
      'SQLAlchemy',
    ],
    github: 'https://github.com/melstonjaiselsequeira/LiveShield',
    demo: 'https://liveshield-k602.onrender.com',
    architectureNodes: ['Camera Stream', 'MediaPipe Landmarks', 'PyTorch Anti-Spoof', 'Protected Embeddings'],
  },
  {
    id: 'expenseflow',
    number: '04',
    title: 'ExpenseFlow',
    subtitle: 'Full-Stack Personal Expense Tracker',
    category: 'Full Stack Web',
    status: 'Deployed',
    accent: 'cobalt',
    layout: 'editorial',
    summary:
      'A full-stack expense management web application for tracking, filtering, visualizing, and exporting personal spending.',
    overview:
      'Designed around clean CRUD workflows with Flask and SQLite, offering interactive spending charts, multi-criteria filtering, search and sorting, and one-click CSV export deployed live on Render.',
    features: [
      'Full create, read, update, and delete (CRUD) expense workflows',
      'Category and date-range transaction filtering',
      'Instant keyword search and column sorting',
      'Interactive spending-trend and category-breakdown charts',
      'CSV export for external spreadsheet analysis',
      'Persistent SQLite storage deployed on Render',
    ],
    technologies: ['Python', 'Flask', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
    image: '/projects/expenseflow.png',
    demo: 'https://expense-tracker-wph9.onrender.com/',
    architectureNodes: ['Web UI', 'Flask Routes', 'SQLite Store', 'Charts & CSV Export'],
  },
  {
    id: 'terrawatch-ai',
    number: '05',
    title: 'TerraWatch AI',
    subtitle: 'Satellite Image Change-Detection Prototype',
    category: 'Computer Vision Prototype',
    status: 'Prototype',
    accent: 'ember',
    layout: 'editorial',
    summary:
      'A prototype that compares before-and-after satellite imagery, applies pixel-level thresholding, and produces visual change overlays.',
    overview:
      'Powered by Python, FastAPI, and Uvicorn, TerraWatch AI computes pixel-level difference masks, calculates changed-pixel percentages, and generates structured JSON and PDF incident summaries for review.',
    features: [
      'Before-and-after satellite image pair comparison',
      'Pixel-level thresholding and visual change overlay generation',
      'Automated changed-pixel percentage calculation',
      'Structured JSON and PDF incident summary export',
      'FastAPI + Uvicorn serving layer',
    ],
    caveat:
      'Prototype scope: does not currently provide georeferencing, real-world area estimation, or automated cause classification.',
    technologies: ['Python', 'FastAPI', 'Uvicorn', 'Image Processing'],
    github: 'https://github.com/melstonjaiselsequeira/terrawatch',
    demo: 'https://terrawatch-sepia.vercel.app',
    architectureNodes: ['Before / After Pair', 'Pixel Thresholding', 'Visual Overlay', 'JSON & PDF Summary'],
  },
  {
    id: 'obsera-health',
    number: '06',
    title: 'OBSERA-Health',
    subtitle: 'Maternal Health Risk Analysis',
    category: 'Data Science & ML',
    status: 'Deployed',
    accent: 'violet',
    layout: 'editorial',
    summary:
      'A data-focused machine-learning application for maternal-health risk prediction and geographic exploratory analysis.',
    overview:
      'Built with Python, Streamlit, and Pandas to explore healthcare indicators across district-level and state-level views, supporting clear geographic pattern exploration.',
    features: [
      'Maternal-health risk prediction & exploratory analysis',
      'District-level comparative data views',
      'State-level aggregate risk breakdown',
      'Geographic pattern exploration via Streamlit UI',
    ],
    technologies: ['Python', 'Streamlit', 'Pandas'],
    image: '/projects/obsera-health.png',
    github: 'https://github.com/melstonjaiselsequeira/OBSERA-Health',
    demo: 'https://obsera-health.streamlit.app/',
    architectureNodes: ['Health Indicators', 'Pandas Pipeline', 'Risk Model', 'District & State Views'],
  },
];
