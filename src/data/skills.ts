export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  tagline: string;
  accent: 'cobalt' | 'violet' | 'ember';
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    index: '01',
    title: 'Programming Languages',
    tagline: 'Core languages for systems, scripting, web, and querying.',
    accent: 'cobalt',
    skills: ['Python', 'JavaScript (ES6+)', 'TypeScript', 'Java', 'C', 'SQL'],
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend Development',
    tagline: 'Responsive component architectures and modern styling.',
    accent: 'violet',
    skills: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    index: '03',
    title: 'Backend Development & APIs',
    tagline: 'RESTful services, data validation, and application logic.',
    accent: 'cobalt',
    skills: ['Node.js', 'Express.js', 'Flask', 'FastAPI', 'REST APIs', 'Mongoose'],
  },
  {
    id: 'databases',
    index: '04',
    title: 'Databases',
    tagline: 'Relational and document persistence for web and analytics.',
    accent: 'ember',
    skills: ['MongoDB', 'MySQL', 'SQLite', 'PostgreSQL'],
  },
  {
    id: 'data',
    index: '05',
    title: 'Data Analysis & Processing',
    tagline: 'Structured ingestion, transformation, and pipeline fundamentals.',
    accent: 'cobalt',
    skills: ['Pandas', 'Data Analysis', 'CSV Processing', 'Data Pipeline Concepts'],
  },
  {
    id: 'ai-ml',
    index: '06',
    title: 'AI, Machine Learning & NLP',
    tagline: 'Applied modeling, text extraction, anomaly detection, and LLMs.',
    accent: 'violet',
    skills: [
      'scikit-learn',
      'spaCy',
      'Natural Language Processing (NLP)',
      'Machine Learning',
      'Streamlit',
      'LLM',
      'RAG',
    ],
  },
  {
    id: 'tools',
    index: '07',
    title: 'Tools & Platforms',
    tagline: 'Version control, cloud hosting, and developer environments.',
    accent: 'ember',
    skills: ['Git', 'GitHub', 'VS Code', 'Render', 'Vercel', 'InfinityFree', 'Supabase'],
  },
  {
    id: 'engineering',
    index: '08',
    title: 'Software Engineering',
    tagline: 'Maintainable structure, verification, and algorithmic thinking.',
    accent: 'cobalt',
    skills: ['MVC Architecture', 'Debugging', 'Testing', 'Data Structures & Algorithms (DSA)'],
  },
];
