export interface EducationItem {
  degree: string;
  shortDegree: string;
  institution: string;
  location: string;
  period: string;
  cgpa: string;
  status: 'In Progress' | 'Completed';
  focus: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  domain: string;
}

export interface JobSimulationItem {
  company: string;
  program: string;
  typeLabel: string;
  highlights: string[];
  skillsGained: string[];
}

export interface WorkshopItem {
  title: string;
  organizer: string;
  highlights: string[];
  tags: string[];
}

export const educationList: EducationItem[] = [
  {
    degree: 'Master of Computer Applications (MCA)',
    shortDegree: 'MCA',
    institution: 'PES University',
    location: 'Bengaluru, Karnataka',
    period: 'September 2025 – Present',
    cgpa: '7.50 / 10.0',
    status: 'In Progress',
    focus:
      'Graduate studies in software engineering, data systems, machine learning, and applied computing.',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    shortDegree: 'BCA',
    institution: 'St. Aloysius College',
    location: 'Mangaluru, Karnataka',
    period: 'August 2022 – May 2025',
    cgpa: '7.50 / 10.0',
    status: 'Completed',
    focus:
      'Undergraduate foundation in computer science, data structures, databases, and full-stack web development.',
  },
];

export const certificationsList: CertificationItem[] = [
  {
    name: 'AI Agents and Agentic AI',
    issuer: 'Vanderbilt University',
    domain: 'Artificial Intelligence',
  },
  {
    name: 'Data Analytics',
    issuer: 'Google',
    domain: 'Data & Analytics',
  },
  {
    name: 'Web Development',
    issuer: 'Meta',
    domain: 'Full Stack Web',
  },
  {
    name: 'AI/ML Engineering',
    issuer: 'Microsoft',
    domain: 'Machine Learning',
  },
  {
    name: 'Junior Software Development',
    issuer: 'Amazon',
    domain: 'Software Engineering',
  },
  {
    name: 'Data Analysis with SQL, Excel and Power BI',
    issuer: 'Microsoft',
    domain: 'Business Intelligence',
  },
  {
    name: 'Fundamentals of Financial Analysis',
    issuer: 'London Business School',
    domain: 'Quantitative & Finance',
  },
  {
    name: 'Graphic Design',
    issuer: 'St. Aloysius College',
    domain: 'Visual Design',
  },
];

export const jobSimulationsList: JobSimulationItem[] = [
  {
    company: 'British Airways',
    program: 'Data Science',
    typeLabel: 'Virtual Job Simulation',
    highlights: [
      'Analysed customer behaviour and identified actionable trends.',
      'Explored predictive modelling to understand customer preferences.',
      'Used structured data analysis to support business decisions.',
    ],
    skillsGained: ['Python', 'Data Analysis', 'Machine Learning', 'Data Visualization'],
  },
  {
    company: 'Tata',
    program: 'Generative AI',
    typeLabel: 'Virtual Job Simulation',
    highlights: [
      'Explored Large Language Models (LLMs) and applied AI prompting concepts.',
      'Studied how Generative AI can improve business processes.',
      'Investigated AI-powered business solutions for enterprise workflows.',
    ],
    skillsGained: ['Generative AI', 'Prompt Engineering', 'LLMs', 'AI Problem Solving'],
  },
  {
    company: 'JPMorgan Chase & Co.',
    program: 'Quantitative Research',
    typeLabel: 'Virtual Job Simulation',
    highlights: [
      'Explored financial and market-related datasets.',
      'Applied mathematical and statistical concepts to identify patterns.',
      'Studied financial modelling and quantitative methods for decision support.',
    ],
    skillsGained: ['Python', 'Statistics', 'Mathematics', 'Financial Modelling', 'Data Analysis'],
  },
];

export const hackathonsList: string[] = [
  'Adobe Hackathon',
  'Code Noir Hackathon',
  'Code Varient Hackathon',
  'Hackathrone Hackathon',
  'Orca Code Hackathon',
  'Pune Hackathon',
  'RankUp Code Hackathon',
  'StartupX Hackathon',
  'VibeX Hackathon',
  'HID Hackathon',
];

export const workshopsList: WorkshopItem[] = [
  {
    title: 'Audio Intelligence',
    organizer: 'Aura',
    highlights: [
      'Explored AI-powered audio processing, speech recognition, and speech-to-text technologies.',
      'Learned how AI can be applied to build voice-enabled applications and intelligent audio solutions.',
    ],
    tags: ['Audio AI', 'Speech Recognition', 'Speech-to-Text'],
  },
  {
    title: 'Visual Automation',
    organizer: 'Aura',
    highlights: [
      'Gained practical experience with n8n for designing and automating visual, node-based workflows.',
      'Explored API integrations and AI-powered automation to streamline repetitive tasks.',
    ],
    tags: ['n8n', 'Workflow Automation', 'API Integration', 'Generative AI'],
  },
];
