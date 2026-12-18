export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  year: string;
  grade: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: "AI & ML" | "Data & Analytics" | "Software & Web" | "Design & Finance";
  optional?: boolean;
}

export interface JobSimulationItem {
  id: string;
  role: string;
  company: string;
  platform: string;
  year: string;
  summary: string;
  highlights: string[];
  skills: string[];
}

export interface WorkshopItem {
  id: string;
  title: string;
  organizer: string;
  format: string;
  highlights: string[];
  skills: string[];
}

export interface HackathonItem {
  name: string;
  note?: string;
}

export const educationList: EducationItem[] = [
  {
    id: "mca-pes",
    degree: "Master of Computer Applications (MCA)",
    institution: "PES University",
    location: "Bengaluru, Karnataka",
    period: "September 2025 – Present",
    year: "2026",
    grade: "CGPA: 7.50 / 10.0",
    highlights: [
      "Focusing on advanced software engineering, data engineering pipelines, and applied AI/ML systems.",
      "Active builder across university and national hackathons including HID (in-person) and Societe Generale.",
    ],
  },
  {
    id: "bca-aloysius",
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "St. Aloysius College",
    location: "Mangaluru, Karnataka",
    period: "Graduated May 2025",
    year: "2025",
    grade: "CGPA: 7.50 / 10.0",
    highlights: [
      "Built core computer science foundations in data structures, databases, web development, and software design.",
      "Completed Graphic Design certification alongside full-stack academic projects.",
    ],
  },
];

export const jobSimulations: JobSimulationItem[] = [
  {
    id: "ba-ds",
    role: "Data Science",
    company: "British Airways",
    platform: "Forage Virtual Experience",
    year: "2025",
    summary:
      "Built predictive models to understand customer booking preferences and surfaced actionable trends for business decisions.",
    highlights: [
      "Analyzed customer behavior datasets to identify conversion drivers and demand patterns.",
      "Developed machine learning models and clear data visualizations to support stakeholder decisions.",
    ],
    skills: ["Python", "Data Analysis", "Machine Learning", "Data Visualization"],
  },
  {
    id: "tata-genai",
    role: "Generative AI",
    company: "Tata",
    platform: "Forage Virtual Experience",
    year: "2025",
    summary:
      "Applied Large Language Models and structured prompt engineering to design AI-powered workflow solutions.",
    highlights: [
      "Evaluated how Generative AI can streamline enterprise processes and decision workflows.",
      "Designed structured prompts and practical LLM-assisted problem-solving patterns.",
    ],
    skills: ["Generative AI", "Prompt Engineering", "LLMs", "AI Problem Solving"],
  },
  {
    id: "jpmc-quant",
    role: "Quantitative Research",
    company: "JPMorgan Chase & Co.",
    platform: "Forage Virtual Experience",
    year: "2025",
    summary:
      "Applied mathematical and statistical modeling to analyze financial market datasets and support quantitative decisions.",
    highlights: [
      "Built quantitative models to identify financial patterns, risk curves, and market behavior.",
      "Used Python statistical methods to evaluate pricing and portfolio-related scenarios.",
    ],
    skills: ["Python", "Statistics", "Mathematics", "Financial Modelling", "Data Analysis"],
  },
];

export const workshops: WorkshopItem[] = [
  {
    id: "aura-audio",
    title: "Audio Intelligence",
    organizer: "Aura",
    format: "In-Person Workshop",
    highlights: [
      "Explored AI-powered audio processing, speech recognition, and speech-to-text pipelines.",
      "Learned practical architectures for building voice-enabled applications and intelligent audio solutions.",
    ],
    skills: [
      "Audio AI",
      "Speech-to-Text",
      "Generative AI",
      "Speech Emotion Recognition",
      "Emotion Prediction",
    ],
  },
  {
    id: "aura-automation",
    title: "Visual Automation",
    organizer: "Aura",
    format: "In-Person Workshop",
    highlights: [
      "Gained hands-on experience designing node-based workflow automations with n8n.",
      "Built API integrations and AI-powered automation pipelines to connect services and eliminate repetitive manual tasks.",
    ],
    skills: [
      "n8n",
      "Workflow Automation",
      "Nodes & Triggers",
      "Webhooks",
      "API Integration",
      "AI Model Integration",
      "AI Agents",
    ],
  },
];

export const hackathons: HackathonItem[] = [
  { name: "HID Hackathon", note: "PES University · In-Person" },
  { name: "Adobe Hackathon", note: "Unstop" },
  { name: "Code Noir Hackathon", note: "Unstop" },
  { name: "Code Varient Hackathon", note: "Unstop" },
  { name: "Hack-A-Throne | National Hackathon", note: "Unstop" },
  { name: "Orca Code Hackathon", note: "Unstop" },
  { name: "Pune Hackathon", note: "Unstop" },
  { name: "RankUp Code Hackathon", note: "CodeSprint" },
  { name: "StartupX Hackathon", note: "Unstop" },
  { name: "VibeX Hackathon", note: "Unstop" },
];

export const certifications: CertificationItem[] = [
  {
    id: "vanderbilt-agents",
    title: "AI Agents and Agentic AI",
    issuer: "Vanderbilt University",
    category: "AI & ML",
  },
  {
    id: "google-data",
    title: "Data Analytics",
    issuer: "Google",
    category: "Data & Analytics",
  },
  {
    id: "meta-web",
    title: "Web Development",
    issuer: "Meta",
    category: "Software & Web",
  },
  {
    id: "ms-aiml",
    title: "AI/ML Engineering",
    issuer: "Microsoft",
    category: "AI & ML",
  },
  {
    id: "amazon-jsd",
    title: "Junior Software Development",
    issuer: "Amazon",
    category: "Software & Web",
  },
  {
    id: "ms-sql-bi",
    title: "Data Analysis with SQL, Excel and Power BI",
    issuer: "Microsoft",
    category: "Data & Analytics",
  },
  {
    id: "lbs-finance",
    title: "Fundamentals of Financial Analysis",
    issuer: "London Business School",
    category: "Design & Finance",
  },
  {
    id: "aloysius-graphic",
    title: "Graphic Design",
    issuer: "St. Aloysius College",
    category: "Design & Finance",
  },
  {
    id: "deloitte-finlit",
    title: "Financial Literacy Programme",
    issuer: "Deloitte",
    category: "Design & Finance",
    optional: true,
  },
  {
    id: "aloysius-stock",
    title: "Stock Market Programme",
    issuer: "St. Aloysius College",
    category: "Design & Finance",
    optional: true,
  },
];
