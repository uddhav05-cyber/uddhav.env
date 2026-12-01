export interface ProjectRecord {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly date: string;
  readonly categories: string[];
  readonly languages: string[];
  readonly link?: string;
  readonly caseStudyHref?: string;
  readonly image: string;
  readonly featured?: boolean;
  readonly demoImages?: string[];
}

export const PROJECT_DATA: ProjectRecord[] = [
  {
    id: 'recover-ai',
    title: 'Recover.ai: Agentic Payment Recovery',
    summary:
      'Recover.ai records failed Razorpay subscription payments and uses a deterministic guardrail to bound recovery actions. A seeded simulation exercised the pipeline and recovered 14 of 60 cases, with 46 unresolved or escalated.',
    date: 'Jul 2026',
    categories: ['AI Agents', 'FinTech', 'Back-end'],
    languages: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'Docker', 'LLM', 'Razorpay API'],
    link: 'https://github.com/uddhav05-cyber/Recover.ai',
    caseStudyHref: '/projects/recover-ai/case-study/',
    image: '/projects/recover-ai-dashboard.png',
  },
  {
    id: 'autonomous-coding-agent',
    title: 'Autonomous Coding Agent',
    summary:
      'Research-driven AI software-engineering agent that works on existing repos in a controlled workspace, planned across 15 phases (context selection, tool permissions, verification, evaluation). Secure workspace layer rejects path traversal and symlink escapes and uses atomic writes; covered by unit and integration tests.',
    date: '2026',
    categories: ['AI Agents', 'Developer Tools'],
    languages: ['Python', 'Pydantic', 'pytest', 'Docker'],
    link: 'https://github.com/uddhav05-cyber/autonomous-coding-agent',
    caseStudyHref: '/projects/autonomous-coding-agent/case-study/',
    image: '/projects/autonomous-coding-agent-cover.webp',
  },
  {
    id: 'bharat-setu',
    title: 'Bharat-Setu',
    summary:
      'Zero-cost, pilot-ready platform with satellite-verified carbon credits, a village digital twin and crisis detection, replacing 8 AWS services with open-source equivalents. Fraud protocol auto-approves under 10% variance and freezes accounts over 30%; 76 unit tests, React admin dashboard and a voice-enabled PWA.',
    date: 'Jan–Feb 2026',
    categories: ['Full Stack', 'Social Impact'],
    languages: ['Python', 'FastAPI', 'React', 'SQLite', 'SQLAlchemy', 'JWT'],
    link: 'https://github.com/uddhav05-cyber/Bharat_Setu',
    caseStudyHref: '/projects/bharat-setu/case-study/',
    image: '/projects/bharat-setu-cover.webp',
  },
  {
    id: 'opspilot',
    title: 'OpsPilot',
    summary:
      'An IT operations copilot that searches runbooks and answers questions with citations. It supports configurable LLM providers and an offline mock mode.',
    date: '2026',
    categories: ['AI', 'IT Operations'],
    languages: ['Python', 'FastAPI', 'Docker'],
    link: 'https://github.com/uddhav05-cyber/OpsPilot',
    caseStudyHref: '/projects/opspilot/case-study/',
    image: 'https://opengraph.githubassets.com/1/uddhav05-cyber/OpsPilot',
  },
  {
    id: 'portfolio-website',
    title: 'uddhav.env',
    summary:
      'My personal portfolio with selected projects, work experience, technical writing, and a résumé. Built with Next.js 16 and Tailwind CSS 4.',
    date: 'Dec 2025',
    categories: ['Web Development', 'Minimal App'],
    languages: ['Next.js', 'TailwindCSS', 'TypeScript', 'Redis'],
    link: 'https://github.com/uddhav05-cyber/uddhav.env',
    caseStudyHref: '/projects/portfolio-website/case-study/',
    image: 'https://opengraph.githubassets.com/1/uddhav05-cyber/uddhav.env',
    featured: true,
  },
  {
    id: 'breathbudget',
    title: 'Breathbudget',
    summary:
      'Estimates how much air pollution you breathe in during a typical day and compares changes to your routine that could reduce that exposure.',
    date: 'Nov 2026',
    categories: ['Air Quality', 'Data'],
    languages: ['Python'],
    link: 'https://github.com/uddhav05-cyber/Breathbudget',
    caseStudyHref: '/projects/breathbudget/case-study/',
    image: 'https://opengraph.githubassets.com/1/uddhav05-cyber/Breathbudget',
  },
];
