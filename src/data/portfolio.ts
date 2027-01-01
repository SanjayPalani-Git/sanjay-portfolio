export type ProjectStatus = 'Completed' | 'In progress'

export interface ArchitectureNode {
  label: string
  sublabel: string
  tone: 'violet' | 'cyan' | 'slate'
}

export interface ProjectItem {
  id: string
  title: string
  category: string
  status: ProjectStatus
  summary: string
  bullets: string[]
  tools: string[]
  architecture: ArchitectureNode[]
  architectureNote: string
  repoUrl?: string
  isPrivate?: boolean
}

export interface ExperienceItem {
  id: string
  role: string
  company: string
  period: string
  bullets: string[]
  highlights?: string[]
}

export interface SkillCluster {
  id: 'ai' | 'backend' | 'data' | 'cloud'
  label: string
  tagline: string
  accent: 'violet' | 'cyan'
  items: string[]
}

export interface CertificationItem {
  id: string
  title: string
  issuer: string
  date?: string
  note?: string
  accent: 'violet' | 'cyan'
}

export interface PublicationItem {
  id: string
  title: string
  venue: string
  type: 'Journal Paper' | 'Conference Presentation'
  details?: string
  date?: string
}

export interface PipelineStep {
  id: string
  step: string
  title: string
  description: string
  detail: string
  accent: 'violet' | 'cyan'
}

export interface CounterStat {
  id: string
  value: number
  suffix: string
  label: string
  context: string
}

export const portfolioData = {
  profile: {
    name: 'Sanjay P',
    initials: 'SP',
    titles: [
      'AI Engineer',
      'AI Solutions Engineer',
      'Forward Deployed Engineer',
    ],
    location: 'India',
    phone: '+91 9345752465',
    phoneHref: 'tel:+919345752465',
    email: 'sanjaypalanimuthukkalai@gmail.com',
    emailHref: 'mailto:sanjaypalanimuthukkalai@gmail.com',
    linkedinDisplay: 'linkedin.com/in/sanjay-palani-162674332',
    linkedinHref: 'https://linkedin.com/in/sanjay-palani-162674332',
    photoSrc: `${import.meta.env.BASE_URL}sanjay-photo.jpg`,
    photoAlt: 'Portrait of Sanjay P, AI Engineer',
    resumePdfHref: `${import.meta.env.BASE_URL}Sanjay_P_Resume.pdf`,
    resumeFilename: 'Sanjay_P_Resume.pdf',
    heroTagline:
      'Final-year B.E. Computer Science Engineering student (2027) building AI-enabled applications, Retrieval-Augmented Generation (RAG) systems, and validated backend pipelines.',
  },

  nav: [
    { id: 'pipeline', label: 'Pipeline' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'research', label: 'Research' },
    { id: 'contact', label: 'Contact' },
  ],

  pipeline: [
    {
      id: 'query',
      step: '01',
      title: 'Query',
      description:
        'Accept structured user questions and incoming events through clean FastAPI endpoints and REST APIs.',
      detail: 'FastAPI • REST APIs • Schema validation',
      accent: 'violet',
    },
    {
      id: 'retrieve',
      step: '02',
      title: 'Retrieve',
      description:
        'Surface relevant context from organizational or SoC design documents using document retrieval workflows.',
      detail: 'Document retrieval • RAG • Structured storage',
      accent: 'cyan',
    },
    {
      id: 'ground',
      step: '03',
      title: 'Ground',
      description:
        'Anchor LLM prompts and Pydantic v2 validation rules in verified sources to curb unsupported suggestions.',
      detail: 'Prompt Engineering • Pydantic v2 • Hallucination mitigation',
      accent: 'violet',
    },
    {
      id: 'answer',
      step: '04',
      title: 'Answer',
      description:
        'Deliver traceable, source-backed responses and real-time operational views via dashboards and consoles.',
      detail: 'Traceable references • Streamlit • Power BI',
      accent: 'cyan',
    },
  ] as PipelineStep[],

  about: {
    eyebrow: 'About',
    headline: 'Engineering grounded AI from data to deployment.',
    lines: [
      'Final-year B.E. Computer Science Engineering student graduating in 2027,',
      'with hands-on internship experience in data analytics and AI,',
      'research publications in AI-based cybersecurity and Retrieval-Augmented Generation (RAG),',
      'and Oracle Cloud certifications spanning Generative AI, Data Science, and cloud foundations.',
      'Experienced in developing AI-enabled applications and backend pipelines using Python, FastAPI, LLMs, and document retrieval.',
      'Seeking entry-level AI Engineer, AI Solutions Engineer, or Forward Deployed Engineer opportunities.',
    ],
    stats: [
      {
        id: 'records',
        value: 5000,
        suffix: '+',
        label: 'Records analyzed',
        context: 'Python & SQL datasets during Corizo internship',
      },
      {
        id: 'models',
        value: 3,
        suffix: '',
        label: 'ML models built',
        context: 'Reported ~20% improvement in prediction accuracy',
      },
      {
        id: 'dashboards',
        value: 3,
        suffix: '',
        label: 'Dashboards created',
        context: 'Reported ~30% reduction in manual reporting time',
      },
    ] as CounterStat[],
    education: {
      degree: 'B.E. — Computer Science Engineering',
      institution: 'AAA College of Engineering and Technology',
      graduation: '2027',
      cgpa: '7.77 / 10.00 (up to 6th Semester)',
    },
  },

  skillClusters: [
    {
      id: 'ai',
      label: 'AI',
      tagline: 'Generative AI, RAG & modeling',
      accent: 'violet',
      items: [
        'Machine Learning fundamentals',
        'Deep Learning fundamentals',
        'Large Language Models (LLMs)',
        'Generative AI',
        'Prompt Engineering',
        'Retrieval-Augmented Generation (RAG)',
        'LangChain',
        'AI Agents',
        'scikit-learn',
        'TensorFlow',
        'Model evaluation',
      ],
    },
    {
      id: 'backend',
      label: 'Backend',
      tagline: 'APIs, validation & AI interfaces',
      accent: 'cyan',
      items: [
        'Python',
        'FastAPI',
        'REST APIs',
        'Pydantic v2',
        'Streamlit',
        'Schema validation',
        'API integration',
        'Technical documentation',
      ],
    },
    {
      id: 'data',
      label: 'Data',
      tagline: 'Analytics, querying & storage',
      accent: 'violet',
      items: [
        'SQL',
        'Pandas',
        'NumPy',
        'SQLite',
        'MySQL',
        'Oracle Database',
        'ChromaDB',
        'Power BI',
        'Data preprocessing',
      ],
    },
    {
      id: 'cloud',
      label: 'Cloud',
      tagline: 'Cloud foundations & version control',
      accent: 'cyan',
      items: [
        'Oracle Cloud Infrastructure (OCI)',
        'Git',
        'GitHub',
      ],
    },
  ] as SkillCluster[],

  projects: [
    {
      id: 'soc-agentic-rag',
      title: 'Agentic RAG-Based Intelligent SoC Design, Verification and Learning Assistant',
      category: 'Final-Year Project',
      status: 'In progress',
      summary:
        'AI-assisted system for querying SoC design documents and supporting Verilog/SystemVerilog RTL review, verification, and debugging.',
      bullets: [
        'Developing an AI-assisted system for querying SoC design documents and supporting Verilog/SystemVerilog RTL review, verification, and debugging.',
        'Emphasizes grounded responses, traceable references, and avoiding unsupported or non-synthesizable code suggestions.',
      ],
      tools: ['Agentic RAG', 'SoC Docs', 'Verilog / SystemVerilog', 'Grounded Responses'],
      architecture: [
        { label: 'SoC Design Docs', sublabel: 'RTL & specs', tone: 'slate' },
        { label: 'Agentic RAG', sublabel: 'Document retrieval', tone: 'violet' },
        { label: 'Grounding Check', sublabel: 'No unsupported code', tone: 'cyan' },
        { label: 'Traceable Output', sublabel: 'Review & debug help', tone: 'violet' },
      ],
      architectureNote: 'Conceptual flow based on project description (In progress).',
    },
    {
      id: 'webhook-validation-pipeline',
      title: 'Webhook Validation Pipeline',
      category: 'Backend & Data Pipeline',
      status: 'Completed',
      summary:
        'Webhook ingestion and schema-validation pipeline using Pydantic v2 models, SQLite structured event storage, and a real-time Streamlit console.',
      bullets: [
        'Built a webhook ingestion and schema-validation pipeline using Pydantic v2 models and SQLite for structured event storage.',
        'Developed a Streamlit console to inspect pipeline activity and validation outcomes in real time.',
      ],
      tools: ['FastAPI', 'Pydantic v2', 'SQLite', 'Streamlit'],
      architecture: [
        { label: 'Webhook Events', sublabel: 'Incoming payloads', tone: 'slate' },
        { label: 'FastAPI', sublabel: 'Ingestion API', tone: 'violet' },
        { label: 'Pydantic v2', sublabel: 'Schema validation', tone: 'cyan' },
        { label: 'SQLite', sublabel: 'Structured storage', tone: 'violet' },
        { label: 'Streamlit', sublabel: 'Real-time console', tone: 'cyan' },
      ],
      architectureNote: 'Implemented ingestion, validation, storage, and monitoring flow.',
      repoUrl: 'https://github.com/SanjayPalani-Git/webhook-validation-pipeline',
    },
    {
      id: 'enterprise-rag-intelligence',
      title: 'Enterprise RAG Intelligence System',
      category: 'Applied AI Project',
      status: 'Completed',
      summary:
        'Production-style internal knowledge assistant for uploading PDF, DOCX, and TXT documents and asking strictly grounded questions with page-level source citations.',
      bullets: [
        'Architected a modular FastAPI + Pydantic v2 backend with semantic document chunking, department-level metadata filtering, persistent ChromaDB vector storage, and idempotent re-indexing.',
        'Designed strict grounding guardrails with local and cloud LLM provider flexibility, returning verifiable filename, page number, relevance score, and quoted excerpts.',
        'Built an interactive Streamlit chat console featuring sidebar uploads, department filters, document lifecycle controls, and expandable citation cards under every response.',
      ],
      tools: ['FastAPI', 'Pydantic v2', 'LangChain', 'ChromaDB', 'Ollama / Gemini', 'Streamlit'],
      architecture: [
        { label: 'Org Documents', sublabel: 'PDF / DOCX / TXT', tone: 'slate' },
        { label: 'Chunk & Embed', sublabel: 'ChromaDB vectors', tone: 'violet' },
        { label: 'Dept Retrieval', sublabel: 'Metadata filter', tone: 'cyan' },
        { label: 'Strict Grounding', sublabel: 'Ollama / Gemini', tone: 'violet' },
        { label: 'Cited Answer', sublabel: 'Streamlit UI', tone: 'cyan' },
      ],
      architectureNote:
        'High-level architecture showcase only. Source code is kept private to protect startup IP.',
      isPrivate: true,
    },
    {
      id: 'aaacet-connect',
      title: 'AAACET Connect – College Community Mobile Application',
      category: 'Mobile Platform',
      status: 'In progress',
      summary:
        'Planned multi-user mobile application connecting students, parents, and administration through a centralized campus platform.',
      bullets: [
        'Planning a multi-user college mobile application connecting students, parents, and administration through a centralized platform for campus communication, announcements, and student-related information.',
      ],
      tools: ['Flutter', 'Firebase'],
      architecture: [
        { label: 'Users', sublabel: 'Students, parents, admin', tone: 'slate' },
        { label: 'Flutter App', sublabel: 'Mobile interface', tone: 'violet' },
        { label: 'Firebase', sublabel: 'Centralized platform', tone: 'cyan' },
        { label: 'Campus Hub', sublabel: 'Announcements & info', tone: 'violet' },
      ],
      architectureNote: 'Planned architecture based on project scope (In progress).',
    },
  ] as ProjectItem[],

  experience: [
    {
      id: 'techvolt-2026',
      role: 'Data Analytics Intern',
      company: 'Techvolt Software Pvt Ltd',
      period: 'June 2026',
      bullets: [
        'Cleaned, transformed, and analyzed business datasets using Python (Pandas and NumPy) and SQL to identify trends and support data-driven decisions.',
        'Performed exploratory data analysis and created Power BI dashboards to communicate key metrics to stakeholders.',
        'Documented analytical findings and communicated actionable insights through structured reports and visualizations.',
      ],
      highlights: ['Python (Pandas & NumPy)', 'SQL', 'Power BI', 'EDA'],
    },
    {
      id: 'corizo-2025',
      role: 'AI and Data Analytics Intern',
      company: 'Corizo',
      period: 'January 2025 – February 2025',
      bullets: [
        'Built three machine learning models using Python and SQL on datasets containing more than 5,000 records; reported approximately 20% improvement in prediction accuracy.',
        'Created three dashboards from model outputs, reducing manual reporting time by approximately 30%.',
      ],
      highlights: ['5,000+ records', '3 ML models', '~20% accuracy lift', '~30% faster reporting'],
    },
  ] as ExperienceItem[],

  journalPapers: [
    {
      id: 'ijcrt-cybersecurity',
      title: 'Enhancing Cybersecurity Using AI for Real-Time Threat Detection',
      venue: 'International Journal of Creative Research Thoughts (IJCRT)',
      type: 'Journal Paper',
    },
    {
      id: 'ijcrt-rag',
      title:
        'Retrieval-Augmented Generation (RAG): A Comprehensive Architectural Framework for Hallucination Mitigation in Large Language Models',
      venue: 'International Journal of Creative Research Thoughts (IJCRT)',
      type: 'Journal Paper',
    },
  ] as PublicationItem[],

  conferencePresentations: [
    {
      id: 'nextgen-2026',
      title:
        'Digital Twin-Based Fake Data Injection Detection in Smart Microgrids with QAQA-Driven Sensor Selection',
      venue: 'NEXTGEN 26 (NGCSE13)',
      details: 'ISTE-sponsored international conference, AAACET',
      date: '15–16 October 2026',
      type: 'Conference Presentation',
    },
  ] as PublicationItem[],

  certifications: [
    {
      id: 'oci-genai-2025',
      title: 'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional',
      issuer: 'Oracle',
      date: '2025',
      accent: 'violet',
    },
    {
      id: 'oci-ds-2025',
      title: 'Oracle Cloud Infrastructure 2025 Certified Data Science Professional',
      issuer: 'Oracle',
      date: '2025',
      accent: 'cyan',
    },
    {
      id: 'oci-foundations-2025',
      title: 'Oracle Cloud Infrastructure 2025 Certified Foundations Associate',
      issuer: 'Oracle',
      date: '2025',
      accent: 'violet',
    },
    {
      id: 'oracle-agent-studio',
      title: 'Oracle Fusion AI Agent Studio Foundations Associate – Release 1',
      issuer: 'Oracle',
      accent: 'cyan',
    },
    {
      id: 'oci-sunbird',
      title: 'OCI for Sunbird Ed Specialty',
      issuer: 'Oracle',
      accent: 'violet',
    },
    {
      id: 'nptel-cloud-2026',
      title: 'NPTEL Online Certification – Cloud Computing',
      issuer: 'IIT Kharagpur',
      date: 'Jul–Oct 2026',
      note: 'Elite, 75%; 12-week course',
      accent: 'cyan',
    },
    {
      id: 'seed-ai-deakin',
      title: 'SEED-AI (Skills for Education, Employment and Digital AI)',
      issuer: 'Deakin University',
      accent: 'violet',
    },
    {
      id: 'skillup-analytics',
      title: 'Introduction to Data Analytics',
      issuer: 'SkillUp by Simplilearn',
      accent: 'cyan',
    },
    {
      id: 'corizo-analytics',
      title: 'Data Analytics Course',
      issuer: 'Corizo',
      accent: 'violet',
    },
  ] as CertificationItem[],

  contact: {
    eyebrow: 'Contact',
    headline: "Let's build something",
    subtext:
      'Open to entry-level AI Engineer, AI Solutions Engineer, and Forward Deployed Engineer opportunities.',
  },
}
