export interface SkillCategory {
  id: string;
  label: string;
  tagline: string;
  accent: "blue" | "violet" | "indigo" | "cyan";
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    label: "Programming",
    tagline: "Core languages for systems, web applications, and data workflows",
    accent: "blue",
    skills: ["Python", "JavaScript", "TypeScript", "Java", "C", "SQL"],
  },
  {
    id: "frontend",
    label: "Frontend",
    tagline: "Responsive, accessible interfaces and interactive web experiences",
    accent: "violet",
    skills: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    id: "backend",
    label: "Backend",
    tagline: "RESTful services, authentication layers, and API orchestration",
    accent: "indigo",
    skills: ["Node.js", "Express.js", "Flask", "FastAPI", "REST APIs", "Mongoose"],
  },
  {
    id: "databases",
    label: "Databases",
    tagline: "Relational, document, and embedded data stores",
    accent: "cyan",
    skills: ["MongoDB", "MySQL", "SQLite", "PostgreSQL"],
  },
  {
    id: "aiml",
    label: "AI / ML",
    tagline: "Natural language processing, anomaly detection, and applied models",
    accent: "violet",
    skills: [
      "scikit-learn",
      "spaCy",
      "NLP",
      "Machine Learning",
      "LLM",
      "RAG",
      "Streamlit",
    ],
  },
  {
    id: "data",
    label: "Data",
    tagline: "Ingestion, transformation, profiling, and structured pipelines",
    accent: "blue",
    skills: ["Pandas", "Data Analysis", "CSV Processing", "Data Pipeline Concepts"],
  },
  {
    id: "tools",
    label: "Tools",
    tagline: "Version control, cloud deployment, and developer platforms",
    accent: "indigo",
    skills: ["Git", "GitHub", "VS Code", "Render", "Vercel", "Supabase"],
  },
  {
    id: "engineering",
    label: "Software Engineering",
    tagline: "Architecture discipline, problem solving, and quality practices",
    accent: "cyan",
    skills: ["MVC Architecture", "Debugging", "Testing", "DSA"],
  },
];

export const softSkills: string[] = [
  "Problem Solving",
  "Communication",
  "Initiative",
  "Teamwork",
  "Adaptability",
  "Time Management",
  "Creativity",
];
