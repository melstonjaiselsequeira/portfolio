export interface ProfileData {
  name: string;
  firstName: string;
  middleName: string;
  lastName: string;
  monogram: string;
  headline: string;
  identityLine: string;
  roles: string[];
  heroSummary: string;
  aboutParagraphs: string[];
  aboutHighlights: { label: string; value: string; detail: string }[];
  softSkills: string[];
  location: string;
  email: string;
  phone: string;
  phoneHref: string;
  resumeUrl: string;
  resumeFileName: string;
  avatarUrl: string;
  socials: {
    github: string;
    linkedin: string;
    portfolio: string;
  };
}

export const profile: ProfileData = {
  name: 'Melston Jaisel Sequeira',
  firstName: 'Melston',
  middleName: 'Jaisel',
  lastName: 'Sequeira',
  monogram: 'MJS',
  headline: 'Building Intelligent Solutions Through Code & Creativity.',
  identityLine: 'Data Engineer | Machine Learning | Software Engineer | Full Stack Developer',
  roles: [
    'Data Engineer',
    'Machine Learning Enthusiast',
    'Software Developer',
    'Full Stack Developer',
  ],
  heroSummary:
    'MCA candidate at PES University with a BCA foundation, crafting full-stack web applications, data-processing workflows, and applied machine learning & NLP systems.',
  aboutParagraphs: [
    'I am an MCA student at PES University, Bengaluru, building on a Bachelor of Computer Applications (BCA) from St. Aloysius College, Mangaluru. My work sits at the intersection of full-stack software development, data engineering, and applied machine learning.',
    'Across academic initiatives, self-directed builds, and ten hackathons, I have developed end-to-end applications using Python, JavaScript, TypeScript, SQL, React, Flask, and FastAPI — ranging from NLP resume-matching pipelines and anomaly-detection prototypes to biometric liveness workflows and interactive analytics dashboards.',
    'I care deeply about clean API design, reliable database schemas, thoughtful user interfaces, and pragmatic problem solving. I am actively seeking entry-level opportunities across software development, data engineering/analytics, and AI/ML.',
  ],
  aboutHighlights: [
    {
      label: 'Current Degree',
      value: 'MCA · PES University',
      detail: 'Bengaluru · Sep 2025 – Present',
    },
    {
      label: 'Core Domains',
      value: 'Data · AI/ML · Full Stack',
      detail: 'APIs, Pipelines, NLP & Modern Web',
    },
    {
      label: 'Hands-On Output',
      value: '6 Projects · 10 Hackathons',
      detail: 'Academic, Prototype & Deployed Systems',
    },
  ],
  softSkills: [
    'Problem Solving',
    'Communication',
    'Initiative',
    'Teamwork',
    'Adaptability',
    'Time Management',
    'Creativity',
  ],
  location: 'Bengaluru, Karnataka, India',
  email: 'melstonjaiselsequeira@gmail.com',
  phone: '+91-7337764722',
  phoneHref: 'tel:+917337764722',
  resumeUrl: '/Melston_Jaisel_Sequeira_Resume.pdf',
  resumeFileName: 'Melston_Sequeira_Master_Resume.pdf',
  avatarUrl: '/avatar.jpg',
  socials: {
    github: 'https://github.com/melstonjaiselsequeira',
    linkedin: 'https://www.linkedin.com/in/melstonjaiselsequeira',
    portfolio: 'https://melston-portfolio.vercel.app/',
  },
};
