// Vite's base ('./' in production, '/' in tests); plain Node (scripts) gets '/'.
const BASE = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL) || '/';

const RESUME_FILENAME = 'Shreeshailya_Patil_AI_ML_Engineer_CV.pdf';

export const PROFILE = {
  name: 'Shreeshailya Patil',
  fullName: 'Shreeshailya Vishwasrao Patil',
  firstName: 'Shreeshailya',
  lastName: 'Patil',
  tagline: 'AI / ML Engineer and Software Developer',
  eyebrow: 'AI / ML Engineer · Software Developer · Sydney',
  location: 'Sydney, NSW, Australia',
  email: 'shreeshailyap@gmail.com',
  siteUrl: 'https://shreepatil.is-a.dev',
  links: {
    github: 'https://github.com/ShreePatil19',
    linkedin: 'https://linkedin.com/in/shreeshailya-patil-353985211',
  },
  resume: {
    href: `${BASE}resume/${RESUME_FILENAME}`,
    path: `/resume/${RESUME_FILENAME}`,
    label: 'Resume (PDF)',
    filename: RESUME_FILENAME,
  },
  tags: [
    { label: 'ML Engineer', tone: 'ml' },
    { label: 'AI Engineer', tone: 'data' },
    { label: 'Software Engineer', tone: 'sd' },
  ],
  // Rendered as a paragraph; `strong` fragments are emphasised.
  bio: [
    { text: 'I ship production GenAI systems end to end: ' },
    { text: 'on-prem LLM assistants', strong: true },
    { text: ', ' },
    { text: 'low-latency RAG retrieval', strong: true },
    { text: ', ' },
    { text: 'agentic pipelines', strong: true },
    { text: ' and MLOps with real SLOs. Python, TypeScript, C++ and Java under the hood, with a habit of measuring before claiming: Redis query-path caching, FAISS index tuning, quantized inference on vLLM. Currently completing a ' },
    { text: 'Master of Artificial Intelligence at UTS', strong: true },
    { text: ' in Sydney.' },
  ],
  now: [
    'Master of Artificial Intelligence at UTS, 2026 to 2027',
    'Researching federated fraud detection, first author on a conference manuscript',
    'Open to internships and graduate roles in AI, ML and software, Sydney or remote',
  ],
  availability:
    'Open to internships and graduate roles in AI, ML and software engineering. Sydney, hybrid or remote.',
  workRights:
    'Student visa with Australian work rights. Eligible for the 485 Temporary Graduate visa on completing the Master of AI in 2027.',
  updated: 'August 2026',
};
