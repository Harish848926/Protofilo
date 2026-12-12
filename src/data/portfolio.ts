export interface PortfolioProfile {
  name: string
  role: string
  heroSubtitle: string
  headlineTop: string
  headlineBottom: string
  heroIntro: string
  aboutStatement: string
  aboutSecondary: string
  availability: {
    active: boolean
    label: string
    note: string
  }
  location: string
  email: string
  githubUrl: string
  linkedinUrl: string
  resumeUrl: string
}

export interface VerifiedStat {
  id: string
  value: number
  suffix?: string
  padZero?: boolean
  label: string
  detail: string
}

export type TechCategory = 'Programming' | 'AI & ML' | 'Backend' | 'Database' | 'Tools' | 'Cloud'

export interface TechItem {
  id: string
  name: string
  category: TechCategory
  summary: string
  accent: 'blue' | 'violet' | 'cyan'
}

export interface ArchitectureStage {
  stage: string
  title: string
  detail: string
}

export interface ProjectItem {
  id: string
  number: string
  title: string
  subtitle: string
  category: string
  overview: string
  problemStatement: string
  highlights: string[]
  architecture: ArchitectureStage[]
  stack: string[]
  imageKey: 'cropguard' | 'interview' | 'tourism'
  imageAlt: string
  githubUrl: string
  liveDemoUrl?: string
  accent: 'blue' | 'violet' | 'cyan'
}

export interface TimelineEntry {
  id: string
  kind: 'Education' | 'Internship' | 'Hackathons & Milestones'
  title: string
  organization: string
  period: string
  statusBadge?: string
  description: string
  highlights: string[]
  editableNote?: string
}

export interface CertificationItem {
  id: string
  title: string
  issuer: string
  domain: string
  focus: string[]
  credentialUrl?: string
  imageUrl?: string
}

export const PORTFOLIO_PROFILE: PortfolioProfile = {
  name: 'HARISH V',
  role: 'Python Developer | AI Engineer | Machine Learning Enthusiast',
  heroSubtitle: 'Python Developer | AI & Machine Learning Engineer',
  headlineTop: 'Engineering Intelligence.',
  headlineBottom: "Building What's Next.",
  heroIntro:
    'Computer Science Engineer architecting deep learning pipelines, Retrieval-Augmented Generation workflows, and resilient full-stack applications.',
  aboutStatement:
    'I am a Computer Science Engineer passionate about building intelligent software, Python development, and AI-powered solutions. I enjoy transforming complex problems into practical technology.',
  aboutSecondary:
    'From vision-based agricultural diagnostics backed by the NVIDIA AI ecosystem and RAG pipelines to speech-driven interview simulation and transactional booking platforms, I focus on engineering systems that bridge research-grade AI with clean production software.',
  availability: {
    active: true,
    label: 'Available for Opportunities',
    note: 'Open to Software Engineering, Python & AI/ML roles (Editable in src/data/portfolio.ts)',
  },
  location: 'Chennai, India',
  // Editable email: set your direct email address here for mailto & direct display
  email: 'harish.omkanna@gmail.com',
  githubUrl: 'https://github.com/Harish8489',
  // Editable LinkedIn URL: paste your full LinkedIn profile URL when ready
  linkedinUrl: 'https://www.linkedin.com/in/harishvekatraman/',
  resumeUrl: '/Harish_V_Resume.pdf',
}

export const VERIFIED_STATS: VerifiedStat[] = [
  {
    id: 'projects',
    value: 3,
    padZero: true,
    label: 'Featured Systems',
    detail: 'CropGuard AI, AI Interview Simulator & Tourism Booking System',
  },
  {
    id: 'certifications',
    value: 6,
    padZero: true,
    label: 'Learning Credentials',
    detail: 'TCS, Infosys, Cisco, NxtWave, AWS & IIT Kharagpur programs',
  },
  {
    id: 'technologies',
    value: 21,
    label: 'Core Technologies',
    detail: 'Across Python, AI/ML, LLMs, RAG, Node.js, Databases & Cloud',
  },
  {
    id: 'disciplines',
    value: 4,
    padZero: true,
    label: 'Engineering Pillars',
    detail: 'Python Systems · Deep Learning · RAG & LLMs · Full-Stack Web',
  },
]

export const TECH_CATEGORIES: TechCategory[] = [
  'Programming',
  'AI & ML',
  'Backend',
  'Database',
  'Tools',
  'Cloud',
]

export const TECH_STACK: TechItem[] = [
  // Programming
  { id: 'python', name: 'Python', category: 'Programming', summary: 'Primary language for AI pipelines, ML modeling & automation', accent: 'blue' },
  { id: 'java', name: 'Java', category: 'Programming', summary: 'Object-oriented architecture & core algorithmic problem solving', accent: 'violet' },
  { id: 'c', name: 'C', category: 'Programming', summary: 'Foundational systems programming & memory-level understanding', accent: 'cyan' },
  { id: 'cpp', name: 'C++', category: 'Programming', summary: 'Performance-oriented data structures & computational logic', accent: 'blue' },
  { id: 'javascript', name: 'JavaScript', category: 'Programming', summary: 'Interactive web interfaces, async workflows & full-stack apps', accent: 'violet' },

  // AI & ML
  { id: 'ml', name: 'Machine Learning', category: 'AI & ML', summary: 'Supervised & unsupervised modeling, feature engineering & evaluation', accent: 'cyan' },
  { id: 'dl', name: 'Deep Learning', category: 'AI & ML', summary: 'Neural networks & computer vision classification architectures', accent: 'blue' },
  { id: 'nlp', name: 'NLP', category: 'AI & ML', summary: 'Text understanding, semantic retrieval & speech-text pipelines', accent: 'violet' },
  { id: 'genai', name: 'Generative AI', category: 'AI & ML', summary: 'Prompt orchestration, multimodal synthesis & domain-adapted assistants', accent: 'cyan' },
  { id: 'llms', name: 'LLMs', category: 'AI & ML', summary: 'Context-aware reasoning, structured outputs & automated evaluation', accent: 'blue' },
  { id: 'rag', name: 'RAG', category: 'AI & ML', summary: 'Retrieval-Augmented Generation grounding responses in curated knowledge', accent: 'violet' },

  // Backend
  { id: 'nodejs', name: 'Node.js', category: 'Backend', summary: 'Event-driven backend runtime for scalable APIs & services', accent: 'cyan' },
  { id: 'expressjs', name: 'Express.js', category: 'Backend', summary: 'Modular REST routing, middleware pipelines & request validation', accent: 'blue' },

  // Database
  { id: 'mongodb', name: 'MongoDB', category: 'Database', summary: 'Document-oriented storage for flexible application schemas', accent: 'violet' },
  { id: 'mysql', name: 'MySQL', category: 'Database', summary: 'Relational schema design, ACID transactions & structured queries', accent: 'cyan' },

  // Tools
  { id: 'git', name: 'Git', category: 'Tools', summary: 'Branching workflows, version tracking & collaborative engineering', accent: 'blue' },
  { id: 'github', name: 'GitHub', category: 'Tools', summary: 'Repository hosting, issue tracking & open-source collaboration', accent: 'violet' },
  { id: 'vscode', name: 'VS Code', category: 'Tools', summary: 'Primary IDE with debugging, linting & TypeScript/Python tooling', accent: 'cyan' },
  { id: 'colab', name: 'Google Colab', category: 'Tools', summary: 'GPU-accelerated notebook experimentation & model prototyping', accent: 'blue' },

  // Cloud
  { id: 'aws', name: 'AWS Fundamentals', category: 'Cloud', summary: 'Core cloud compute, storage & deployment architecture concepts', accent: 'violet' },
  { id: 'nvidia', name: 'NVIDIA AI Ecosystem', category: 'Cloud', summary: 'GPU-accelerated inference workflows & AI platform tooling', accent: 'cyan' },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cropguard',
    number: 'PROJECT 01',
    title: 'CROPGUARD',
    subtitle: 'AI-Based Plant Disease Detection & Organic Advisory',
    category: 'Computer Vision · Deep Learning · RAG',
    overview:
      'CropGuard is an end-to-end agricultural intelligence platform that identifies plant leaf diseases from imagery using deep learning models trained on the PlantVillage dataset and pairs every diagnosis with Retrieval-Augmented Generation (RAG) organic treatment guidance.',
    problemStatement:
      'Farmers and growers often identify crop infections too late or apply broad chemical treatments without accurate pathology context. Generic classifiers output only a class label without actionable, sustainable remediation steps tailored to the diagnosed condition.',
    highlights: [
      'Trained and evaluated on the PlantVillage leaf disease dataset',
      'Deep learning classification pipeline for multi-class plant pathology detection',
      'Retrieval-Augmented Generation (RAG) grounding responses in verified organic remedy knowledge',
      'AI-based organic treatment & preventive care recommendations',
      'Built leveraging NVIDIA AI ecosystem tooling for accelerated inference',
    ],
    architecture: [
      {
        stage: '01 · Ingestion',
        title: 'Leaf Image Capture & Preprocessing',
        detail: 'Normalizes uploaded crop imagery, resizes tensors, and prepares input batches for vision inference.',
      },
      {
        stage: '02 · Vision Model',
        title: 'Deep Learning Classification (PlantVillage)',
        detail: 'Classifies leaf health status and identifies disease category using convolutional / deep neural representations.',
      },
      {
        stage: '03 · Retrieval',
        title: 'RAG Knowledge Indexing',
        detail: 'Queries curated agricultural & organic remedy documents by predicted pathogen context.',
      },
      {
        stage: '04 · Synthesis',
        title: 'NVIDIA AI-Accelerated Advisory',
        detail: 'Generates structured, organic treatment steps, dosage precautions, and prevention protocols.',
      },
    ],
    stack: ['Python', 'Deep Learning', 'PlantVillage Dataset', 'RAG', 'LLMs', 'NVIDIA AI Ecosystem'],
    imageKey: 'cropguard',
    imageAlt: 'CropGuard AI plant disease detection dashboard showing leaf diagnostics and RAG-powered organic treatment recommendations',
    githubUrl: 'https://github.com/Harish8489?tab=repositories',
    accent: 'cyan',
  },
  {
    id: 'ai-interview-simulator',
    number: 'PROJECT 02',
    title: 'AI INTERVIEW SIMULATOR',
    subtitle: 'Speech-Driven Mock Interview & Automated Feedback Engine',
    category: 'Generative AI · Speech Recognition · NLP',
    overview:
      'An interactive interview preparation studio that simulates technical and behavioral mock interviews in real time—dynamically generating role-relevant questions, transcribing spoken answers via speech recognition, and delivering structured, actionable feedback.',
    problemStatement:
      'Preparing for technical interviews often lacks realistic conversational pressure and objective evaluation. Static question banks cannot adapt follow-up prompts or assess clarity, structure, and technical depth from spoken responses.',
    highlights: [
      'Intelligent mock interview sessions tailored to candidate context and topic',
      'Dynamic AI question generation powered by LLMs & prompt orchestration',
      'Real-time speech recognition converting spoken responses into structured transcripts',
      'Automated feedback analyzing technical relevance, communication clarity & improvement areas',
    ],
    architecture: [
      {
        stage: '01 · Prompt Engine',
        title: 'AI Question Generation',
        detail: 'Generates progressive technical and behavioral questions conditioned on topic and session state.',
      },
      {
        stage: '02 · Audio Pipeline',
        title: 'Speech Recognition & Transcription',
        detail: 'Captures candidate audio input and converts spoken explanations into clean text transcripts.',
      },
      {
        stage: '03 · Evaluation',
        title: 'NLP & LLM Response Analysis',
        detail: 'Evaluates conceptual coverage, coherence, and missing key points against interview criteria.',
      },
      {
        stage: '04 · Feedback Loop',
        title: 'Structured Automated Feedback',
        detail: 'Presents actionable coaching notes and follow-up question prompts for continuous improvement.',
      },
    ],
    stack: ['Python', 'Generative AI', 'LLMs', 'NLP', 'Speech Recognition', 'JavaScript'],
    imageKey: 'interview',
    imageAlt: 'AI Interview Simulator interface displaying real-time voice waveform, speech transcript, and automated AI feedback',
    githubUrl: 'https://github.com/Harish8489?tab=repositories',
    accent: 'violet',
  },
  {
    id: 'tourism-package-booking',
    number: 'PROJECT 03',
    title: 'TOURISM PACKAGE BOOKING SYSTEM',
    subtitle: 'Full-Stack Travel Curation & Relational Booking Workflow',
    category: 'Full-Stack Web · Database Architecture',
    overview:
      'A structured full-stack travel management and reservation platform enabling users to explore curated tourism packages, execute multi-step bookings, and persist traveler itineraries and package inventory through clean relational/backend integration.',
    problemStatement:
      'Fragmented travel booking workflows create friction across package discovery, availability management, and reservation tracking. A unified system ensures consistent package data, validated booking transitions, and reliable database persistence.',
    highlights: [
      'Comprehensive package management for destinations, pricing & itineraries',
      'End-to-end multi-step booking workflow with validation & confirmation state',
      'Structured database integration ensuring consistent traveler and package records',
    ],
    architecture: [
      {
        stage: '01 · Catalog UI',
        title: 'Package Discovery & Filtering',
        detail: 'Displays curated travel packages with itinerary breakdowns, schedules, and transparent pricing.',
      },
      {
        stage: '02 · Workflow Layer',
        title: 'Booking State & Validation',
        detail: 'Guides travelers through package selection, passenger details, and booking confirmation.',
      },
      {
        stage: '03 · API Services',
        title: 'Backend Route & Logic Layer',
        detail: 'Handles package CRUD operations, booking requests, and validation rules.',
      },
      {
        stage: '04 · Persistence',
        title: 'Database Integration',
        detail: 'Stores package inventory, traveler records, and booking confirmations reliably.',
      },
    ],
    stack: ['JavaScript', 'Node.js', 'Express.js', 'MySQL', 'MongoDB', 'REST APIs'],
    imageKey: 'tourism',
    imageAlt: 'Tourism Package Booking System web interface showing curated travel packages and multi-step booking workflow',
    githubUrl: 'https://github.com/Harish8489?tab=repositories',
    accent: 'blue',
  },
]

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'btech-cse',
    kind: 'Education',
    title: 'B.Tech in Computer Science and Engineering',
    organization: 'SA Engineering College',
    period: 'Undergraduate Degree Program',
    statusBadge: 'Core Academic Foundation',
    description:
      'Pursuing Bachelor of Technology in Computer Science and Engineering with strong emphasis on Python development, Machine Learning, Deep Learning, database systems, and full-stack software architecture.',
    highlights: [
      'Core coursework in Data Structures, Algorithms, Operating Systems & DBMS',
      'Applied focus on Artificial Intelligence, Deep Learning & NLP systems',
      'Built flagship engineering projects including CropGuard and AI Interview Simulator',
    ],
  },
  {
    id: 'internship-editable',
    kind: 'Internship',
    title: 'Software / AI Engineering Internship',
    organization: 'Seeking Industry Internship · Editable Entry',
    period: 'Available for Opportunities',
    statusBadge: 'Editable in portfolio.ts',
    description:
      'Ready to contribute to production Python backends, AI/ML workflows, RAG systems, and full-stack web engineering teams. This slot is structured for adding verified internship roles directly in src/data/portfolio.ts.',
    highlights: [
      'Focus areas: Python Engineering, Generative AI / RAG, Node.js & SQL/NoSQL systems',
      'Strong foundation across Git/GitHub workflows and collaborative problem solving',
    ],
    editableNote: 'Update this entry in src/data/portfolio.ts with company name, role, and verified tenure.',
  },
  {
    id: 'hackathons-achievements',
    kind: 'Hackathons & Milestones',
    title: 'Technical Hackathons & Engineering Milestones',
    organization: 'Independent & Collegiate Technical Builds',
    period: 'Ongoing · Editable',
    statusBadge: 'Verified Builds & Learning',
    description:
      'Continuous hands-on prototyping across AI vision diagnostics, speech-driven LLM applications, and multi-stack certifications. Specific hackathon events and placements can be appended here as verified.',
    highlights: [
      'Completed multi-domain certifications across TCS, Infosys, Cisco, NxtWave, AWS & IIT Kharagpur',
      'Architected end-to-end RAG + Deep Learning workflows using PlantVillage & NVIDIA AI ecosystem',
      'Editable milestone slot ready for verified hackathon submissions & recognitions',
    ],
    editableNote: 'Add verified hackathon names, dates, or awards in src/data/portfolio.ts.',
  },
]

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'tcs-genai',
    title: 'Generative AI',
    issuer: 'TCS',
    domain: 'Artificial Intelligence',
    focus: ['Generative AI Foundations', 'Enterprise AI Workflows', 'Prompt & Model Concepts'],
  },
  {
    id: 'infosys-fullstack',
    title: 'Frontend and Backend Development',
    issuer: 'Infosys',
    domain: 'Full-Stack Engineering',
    focus: ['Client-Side Architecture', 'Backend Services', 'End-to-End Web Integration'],
  },
  {
    id: 'cisco-cyber',
    title: 'Networking and Cybersecurity',
    issuer: 'Cisco',
    domain: 'Infrastructure & Security',
    focus: ['Network Protocols', 'Cybersecurity Fundamentals', 'Threat & Defense Principles'],
  },
  {
    id: 'nxtwave-fullstack',
    title: 'Full Stack Development',
    issuer: 'NxtWave',
    domain: 'Software Development',
    focus: ['Modern Web Stack', 'Database Integration', 'Application Architecture'],
  },
  {
    id: 'aws-cloud',
    title: 'AWS Cloud Learning',
    issuer: 'AWS',
    domain: 'Cloud Computing',
    focus: ['Cloud Fundamentals', 'Compute & Storage Services', 'Scalable Cloud Concepts'],
  },
  {
    id: 'iitkgp-genai',
    title: 'Generative AI Learning',
    issuer: 'IIT Kharagpur',
    domain: 'AI Research & Foundations',
    focus: ['LLM Principles', 'Generative Modeling', 'Applied AI Systems'],
  },
]

