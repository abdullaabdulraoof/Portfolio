export interface ProjectPalette {
  bg: string;
  ink: string;
}

export interface ProjectItem {
  num: string;
  id: string;
  category: 'flagship' | 'webapp' | 'ai-iot';
  tag: string;
  title: string;
  desc: string;
  tags: string[];
  img?: string;
  isPortrait?: boolean;
  palette: ProjectPalette;
  builtSummary?: string;
  verifiedSummary?: string;
  honestNote?: string;
  detailsText?: string;
}

export interface ProjectStack {
  key: string;
  num: string;
  title: string;
  desc: string;
  dot: string;
  ids: string[];
}

export interface SkillBar {
  label: string;
  level: string;
  targetWidth: string;
  colorClass: string;
}

export const OFFICE_BG_URI = '/assets/office-bg.jpg';

const makeFrames = (dir: string, count: number) =>
  Array.from({ length: count }, (_, i) => `/assets/sprites/${dir}/${i}.png`);

export const SPRITE_FRAMES = {
  standing: makeFrames('standing', 8),
  coffee: makeFrames('coffee', 7),
  thinking: makeFrames('thinking', 6),
  done: makeFrames('done', 8),
  walk_left: makeFrames('walk_left', 8),
  walk_right: makeFrames('walk_right', 8),
  phone: makeFrames('phone', 8),
  about: makeFrames('about', 8),
  skills: makeFrames('skills', 8),
  projects: makeFrames('projects', 8),
  experience: makeFrames('experience', 8),
};

export const PROJECTS: ProjectItem[] = [
  {
    num: '01',
    id: 'p0101',
    category: 'flagship',
    tag: 'FLAGSHIP · SAAS',
    title: '0101 — AI Agent Office',
    desc: 'Multi-tenant platform where businesses connect AI agents as employees, monitor heartbeats, and visualize live activity.',
    tags: ['Next.js', 'NestJS', 'PostgreSQL 17', 'Prisma', 'Docker'],
    img: OFFICE_BG_URI,
    palette: { bg: '#eceaf6', ink: '#2d256b' },
    builtSummary:
      'Next.js + TypeScript, NestJS, PostgreSQL 17, Prisma, RBAC, CSRF, audit logs, worker leases, agent heartbeats, Docker & 2D office.',
    verifiedSummary: '38/38 unit tests · 4/4 live PostgreSQL integration tests',
    honestNote:
      'External agents support monitoring & telemetry today; universal task dispatch & result-return is a planned milestone.',
  },
  {
    num: '02',
    id: 'tekzo',
    category: 'webapp',
    tag: 'WEBAPP · AI RAG',
    title: 'Tekzo AI — E-Commerce',
    desc: 'MERN shopping platform with a FastAPI conversational assistant powered by embeddings, FAISS vector search, Ollama, and Razorpay.',
    tags: ['React', 'Node.js', 'FastAPI', 'FAISS', 'Ollama'],
    img: '/assets/projects/tekzo.jpg',
    palette: { bg: '#f2edf9', ink: '#4c1d95' },
    detailsText:
      'Combines full e-commerce catalog, shopping cart, and Razorpay checkout with RAG-grounded product discovery using embeddings, FAISS vector indexing, and local Ollama LLM inference.',
  },
  {
    num: '03',
    id: 'pest',
    category: 'ai-iot',
    tag: 'AI · IOT',
    title: 'AI Pest-Control IoT System',
    desc: 'Raspberry Pi prototype using YOLOv8 computer vision to detect pests and drive relay-controlled fan/light actuators and APDS gestures.',
    tags: ['Raspberry Pi', 'YOLOv8', 'Python', 'Relays', 'APDS'],
    img: '/assets/projects/pest.jpg',
    isPortrait: true,
    palette: { bg: '#e8f3ee', ink: '#065f46' },
    detailsText:
      'Connects real-time edge inference on Pi Camera frames to physical actuators, demonstrating Python development, computer vision fundamentals, and hardware integration.',
  },
  {
    num: '04',
    id: 'coolpex',
    category: 'webapp',
    tag: 'CLIENT · ERP/CRM',
    title: 'Coolpex — ERP/CRM System',
    desc: 'Production ERP/CRM platform supporting fumigation & CPC operations, quotations, billing, inventory, and service workflows.',
    tags: ['Angular', 'Node.js', 'Express', 'MongoDB', 'AWS EC2'],
    img: '/assets/projects/coolpex.jpg',
    palette: { bg: '#e9f1fc', ink: '#1e3a8a' },
    detailsText:
      'Full-scale client platform built at CarvingSoft Technologies Ltd featuring RBAC, service management, inventory, quotations, and billing deployed on AWS EC2.',
  },
  {
    num: '05',
    id: 'driver',
    category: 'webapp',
    tag: 'CLIENT · REAL-TIME',
    title: 'Driver Management System',
    desc: 'Multi-role coordination app connecting drivers, customers, and admins with JWT/RBAC and live Socket.IO tracking.',
    tags: ['Angular', 'Node.js', 'Socket.IO', 'MongoDB'],
    img: '/assets/projects/driver.jpg',
    palette: { bg: '#ebeefa', ink: '#243a73' },
    detailsText:
      'Real-time dispatch and ride coordination platform built with separate role-based dashboards and live WebSocket status updates.',
  },
  {
    num: '06',
    id: 'traffic',
    category: 'ai-iot',
    tag: 'AI · CV',
    title: 'AI Traffic Sign Detection',
    desc: 'Real-time traffic sign recognition system built with Python, computer vision, and deep learning for driver assistance.',
    tags: ['Python', 'Computer Vision', 'Deep Learning'],
    img: '/assets/projects/traffic.jpg',
    palette: { bg: '#f5eceb', ink: '#7f1d1d' },
    detailsText:
      'Processes camera streams to detect and classify traffic signs in real time with a clean standby/detection dashboard interface.',
  },
  {
    num: '07',
    id: 'visionaid',
    category: 'ai-iot',
    tag: 'AI · IOT',
    title: 'Vision Aid Navigation',
    desc: 'Assistive system combining Raspberry Pi, sensors, and AI for obstacle detection and smart navigation.',
    tags: ['Raspberry Pi', 'Python', 'Sensors', 'Edge AI'],
    img: '/assets/projects/visionaid.jpg',
    isPortrait: true,
    palette: { bg: '#e7f2f5', ink: '#155e75' },
    detailsText:
      'Hardware-software assistive prototype providing obstacle awareness through onboard sensing and real-time processing.',
  },
  {
    num: '08',
    id: 'gemini',
    category: 'flagship',
    tag: 'AI LAB · PYTHON',
    title: 'Gemini 2.5 Flash Agent',
    desc: 'Python AI agent demonstration with Pydantic structured outputs, tool allowlisting, fallback handling, and step limits.',
    tags: ['Python', 'Gemini 2.5 Flash', 'Pydantic', 'Tool Calling'],
    img: '/assets/projects/gemini.jpg',
    palette: { bg: '#eeedf8', ink: '#312e81' },
    detailsText:
      'Technical demonstration under AI Lab exploring safe tool calling, weather tool integration, typed Pydantic output validation, fallback handling, and max-step loop guardrails.',
  },
];

export const PROJECT_STACKS: ProjectStack[] = [
  {
    key: 'ai',
    num: '01',
    title: 'AI & Agents',
    desc: 'Autonomous agent platforms, heartbeats & tool-calling workflows.',
    dot: '#b85c3e',
    ids: ['p0101', 'gemini'],
  },
  {
    key: 'webapps',
    num: '02',
    title: 'Web Apps',
    desc: 'Full-stack SaaS, ERP/CRM platforms & real-time dispatch systems.',
    dot: '#2563eb',
    ids: ['tekzo', 'coolpex', 'driver'],
  },
  {
    key: 'iot',
    num: '03',
    title: 'AI & IoT',
    desc: 'Edge computer vision, Raspberry Pi builds & smart sensors.',
    dot: '#059669',
    ids: ['pest', 'traffic', 'visionaid'],
  },
];

export const SKILL_COLUMNS: SkillBar[][] = [
  [
    { label: 'Angular · TypeScript', level: 'Strong', targetWidth: '92%', colorClass: 'bg-ink' },
    { label: 'React · Next.js', level: 'Strong', targetWidth: '86%', colorClass: 'bg-ink' },
    { label: 'Node · Express · NestJS', level: 'Strong', targetWidth: '88%', colorClass: 'bg-ink' },
  ],
  [
    { label: 'MongoDB · PostgreSQL 17', level: 'Good', targetWidth: '82%', colorClass: 'bg-clay' },
    { label: 'RAG · FAISS · Ollama', level: 'Practical', targetWidth: '78%', colorClass: 'bg-clay' },
    { label: 'Gemini API · FastAPI', level: 'Good', targetWidth: '80%', colorClass: 'bg-clay' },
  ],
  [
    { label: 'AWS EC2 · Nginx · PM2 · Docker', level: 'Practical', targetWidth: '78%', colorClass: 'bg-[#3c58a8]' },
    { label: 'Socket.IO · WebSockets', level: 'Good', targetWidth: '82%', colorClass: 'bg-[#3c58a8]' },
    { label: 'Agentic AI · YOLOv8 · RPi', level: 'Growing', targetWidth: '68%', colorClass: 'bg-[#588d45]' },
  ],
];

export const RESUME_TXT = `ABDULLA ABDULRAOOF
Software Developer & AI Engineer
Abu Dhabi, UAE | abdullaabdulraoof66@gmail.com | +971 50 968 7916
https://github.com/abdullaabdulraoof | https://www.linkedin.com/in/abdullaabdulraoof/

EXPERIENCE
Software Developer — Carvingsoft Technologies Pvt. Ltd. (May 2025 – Dec 2026)
Intern — Infosys Springboard (Nov 2024 – Jan 2025)

PROJECTS
01. 0101 — AI Agent Office Platform (Next.js, NestJS, PostgreSQL 17, Prisma, Docker, Gemini API)
02. Tekzo AI — AI-Powered E-Commerce Assistant (MERN, FastAPI, FAISS, Ollama, Razorpay)
03. AI Pest-Control IoT System (Raspberry Pi, YOLOv8, Python, Relays, APDS)
04. Coolpex — ERP/CRM System (Angular, Node.js, Express, MongoDB, AWS EC2)
05. Driver Management System (Angular, Node.js, Socket.IO, MongoDB)
06. AI Traffic Sign Detection System (Python, Computer Vision, Deep Learning)
07. Vision Aid — Smart Navigation System (Raspberry Pi, Python, Sensors)
08. Gemini 2.5 Flash Python Agent (Pydantic structured outputs, tool allowlisting)

EDUCATION & CERTIFICATION
B.Tech CSE — M.E.S. College of Engineering & Technology, Kerala (Sep 2021 – Jun 2025, CGPA 6.87)
OCI Certified AI Foundations Associate — Oracle Cloud Infrastructure (2025)
`;
