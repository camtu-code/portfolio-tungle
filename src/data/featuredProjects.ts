// Read-only production aggregates. Definitions and source evidence live in
// docs/research/{cogniassess,s2g-sunstudy}.md. These are dated snapshots, not live counters.
export const PROJECT_SNAPSHOT = { date: '2026-12-06', label: '6 Dec 2026' };

export const PROJECT_METRICS = {
  cogniassess: {
    nonDemoAccounts: 105,
    retainedExams: 51,
    retainedQuestions: 1200,
    publicExams: 35,
    completedResults: 32,
  },
  s2g: {
    registeredAccounts: 1147,
    totalAccountsRaw: 1151,
    positiveDurationSessions: 30720,
    recordedHours: 37793.3,
    activeStudyUsers: 770,
    teamsWithMembers: 33,
    shopItems: 706,
    todos: 6408,
  },
  sunstudy: {
    registeredAccounts: 251,
    positiveDurationSessions: 2446,
    recordedHours: 3170.20,
    teamsWithMembers: 8,
  },
  lifeOfStudy: {
    activeMembers: 370,
    totalMembers: 461,
    guilds: 3,
    segments: 4995,
    recordedHours: 2737.0,
    focusSessions: 113,
    tables: 19,
  },
};

const number = (value: number) => new Intl.NumberFormat('en-US').format(value);

export interface FeaturedProjectData {
  id: string;
  name: string;
  category: string;
  role: string;
  summary: string;
  metricsTitle: string;
  metrics: { label: string; value: string }[];
  metricsNote: string;
  secondaryMetrics?: string;
  tech: string[];
  highlights: { title: string; description: string }[];
  inDevelopment?: string;
  links: { label: string; href: string }[];
  experienceDescription: string;
  resumeDescription: string;
}

const cogni = PROJECT_METRICS.cogniassess;
const s2g = PROJECT_METRICS.s2g;

export const COGNIASSESS: FeaturedProjectData = {
  id: 'cogniassess',
  name: 'CogniAssess',
  category: 'Online Assessment & Exam Operations',
  role: 'Solo Fullstack Developer',
  summary: 'An online assessment platform for teachers, students and education institutions. I own exam authoring, assignment, supervised exam sessions and cognitive feedback, alongside the infrastructure and operational tools that support the product.',
  metricsTitle: 'Assessment platform',
  metrics: [
    { label: 'Registered accounts · demo excluded', value: number(cogni.nonDemoAccounts) },
    { label: 'Retained exams', value: number(cogni.retainedExams) },
    { label: 'Questions in retained exams', value: number(cogni.retainedQuestions) },
    { label: 'Approved public exams', value: number(cogni.publicExams) },
  ],
  metricsNote: 'Nine demo accounts excluded. Exam and question totals exclude soft-deleted exams; public exams are an approved directory subset of the retained exams.',
  tech: ['Next.js 16', 'Prisma', 'TiDB / MySQL', 'Python', 'OpenCV / ONNX', 'Gemini API', 'Cohere API', 'VPS / Nginx'],
  highlights: [
    { title: 'Light RAG & AI Guardrails', description: 'Engineered Light RAG exam authoring with verbatim source chunk citations (C1, C2…) plus zero-latency deterministic AI guardrails blocking direct/indirect prompt injection and off-topic misuse before calling LLMs.' },
    { title: 'Teacher workflows & governance', description: 'Built exam authoring with PDF, image, Word and Excel imports, direct approval UI, draft password preservation, subject catalogs, and independent academic review before publication.' },
    { title: 'Server-side proctoring', description: 'Moved camera analysis to a dedicated Python service using YuNet face detection and YOLOX object detection, with server-recorded exam violations.' },
    { title: 'Cognitive assessment & scoped access', description: 'Combines question-level timing, answer changes and exam results with AI feedback, separating institutional roles and private teacher AI guidance from the free student workspace.' },
  ],
  links: [{ label: 'cna.io.vn', href: 'https://cna.io.vn' }],
  experienceDescription: `Build and maintain an assessment platform with ${number(cogni.nonDemoAccounts)} non-demo registered accounts, ${number(cogni.retainedExams)} retained exams and ${number(cogni.retainedQuestions)} questions. Recent Dec 2026 updates shipped Light RAG exam authoring with citation validation, deterministic AI prompt-injection guardrails, and server-side OpenCV proctoring.`,
  resumeDescription: `${number(cogni.nonDemoAccounts)} non-demo registered accounts; ${number(cogni.retainedExams)} retained exams; ${number(cogni.retainedQuestions)} questions; ${number(cogni.publicExams)} public exams. Built Light RAG exam authoring, deterministic AI guardrails, Word/Excel/PDF imports, institution-scoped review, cognitive feedback and Python/OpenCV proctoring.`,
};

export const S2G: FeaturedProjectData = {
  id: 's2g-sunstudy',
  name: 'S2G Study Together (StudyStream)',
  category: 'Virtual Study Together Community & Real-Time Focus Rooms (s2g.io.vn)',
  role: 'Admin, Founder & Lead Fullstack Engineer',
  summary: 'A virtual study community (Study Together) built around shared focus rooms, subject timers, daily goals and social accountability with 1,147+ clean registered learners across Vietnam. Migrated and consolidated onto a dedicated 4 OCPU / 24 GB Oracle ARM VPS with local MariaDB to support high-concurrency real-time sessions and data consolidation.',
  metricsTitle: 'Production metrics (s2g_unified MariaDB on 24GB VPS)',
  metrics: [
    { label: 'Registered accounts · QA excluded', value: `${number(s2g.registeredAccounts)}+` },
    { label: 'Completed study sessions', value: `${number(s2g.positiveDurationSessions)}+` },
    { label: 'Recorded focused study hours', value: `${number(Math.floor(s2g.recordedHours))}+ hrs` },
    { label: 'Active study participants', value: `${number(s2g.activeStudyUsers)}+ users` },
  ],
  metricsNote: 'Live verified snapshot from MariaDB on production VPS (6 Dec 2026). Excludes QA/test accounts. Sessions count positive-duration records linked to existing accounts; study hours reflect actual server-recorded durations across 33 active teams.',
  secondaryMetrics: `98 database tables · 33 active teams · 706 catalog items · 6,408 completed To-Dos · 131 community posts. SunStudy archive retains an additional 251 historical accounts and 3,170+ recorded hours.`,
  tech: ['Next.js 16', 'Drizzle ORM', 'MariaDB', 'Socket.IO', 'Express.js', 'WebRTC', 'Redis', 'Oracle ARM VPS (24GB)'],
  highlights: [
    { title: 'High-Concurrency Real-Time Server', description: 'A dedicated Express + Socket.IO server handling live room presence, timers, and chat with 60-second database write buffers and server-anchor synchronization to prevent database bottlenecks.' },
    { title: 'VPS Architecture & MariaDB Migration', description: 'Deployed on an Oracle ARM VPS (4 OCPU / 24 GB RAM) running Ubuntu 24.04, Node.js 22, Nginx, and systemd, consolidating 98 relational tables and 37,790+ study hours into local MariaDB.' },
    { title: 'Social Accountability & Gamification', description: 'Engineered study rooms, daily goals, streak recovery, 33 active teams, study couples, Ambassador program (Sứ giả S2G), and an in-app cosmetic shop with 706+ items across tiered rarity.' },
    { title: 'Product Operations & Reliability', description: 'Engineered automatic Vietnam midnight season closings, idempotency-backed settlement, session audit tooling, and zero-downtime rollback releases.' },
  ],
  inDevelopment: 'Testing workspace tools with mistake notebooks and exam roadmaps, server-anchored shared timers/music, host-approved Pass Live rooms and independent competitive ranking on the VPS environment.',
  links: [
    { label: 's2g.io.vn (S2G Study Together)', href: 'https://s2g.io.vn' },
    { label: 'sunstudy.app', href: 'https://sunstudy.app' },
  ],
  experienceDescription: `Develop and operate S2G Study Together as Admin & Founder on a dedicated 24GB VPS with ${number(s2g.registeredAccounts)}+ registered accounts, ${number(s2g.positiveDurationSessions)}+ recorded study sessions, and ${number(Math.floor(s2g.recordedHours))}+ study hours. Architected the real-time Socket.IO server, consolidated MariaDB storage (98 tables), and automated competition seasons.`,
  resumeDescription: `Admin & Founder S2G Study Together: ${number(s2g.registeredAccounts)}+ registered accounts, ${number(s2g.positiveDurationSessions)}+ study sessions, ${number(Math.floor(s2g.recordedHours))}+ recorded hours, ${number(s2g.activeStudyUsers)}+ active study users and ${number(s2g.teamsWithMembers)} active teams on a 24GB VPS with local MariaDB. Built Next.js client, dedicated Socket.IO server, 60s buffer flushes, and community gamification.`,
};

export const CAREVIA: FeaturedProjectData = {
  id: 'carevia-ai',
  name: 'Carevia (AI Healthcare Assistant · Gate 3)',
  category: 'Enterprise AI & Medical Administration (VinUni AI Cohort 5)',
  role: 'Lead Infrastructure & Backend Developer (Team of 4)',
  summary: 'Production-ready (Gate 3) dual-flow medical administration & Health Insurance (BHYT) assistant built for VinUni AI Thuc Chien (Project P-033, Cohort 5). Combines Agent V2 Tool-Calling, <150ms Fast-Path routing, Dual-Oracle deterministic co-pay estimation, and strict medical safety guardrails validated with real outpatient pilot users.',
  metricsTitle: 'VinUni AI Gate 3 Official Evaluation (6 Dec 2026)',
  metrics: [
    { label: 'Agent V2 Test Suite', value: '1,780+ tests' },
    { label: 'Safety & Guardrails', value: '50/50 (100%)' },
    { label: 'RAG Numeric & Multi-turn', value: '37/37 · 88/90' },
    { label: 'Pilot & Cost / Turn', value: '64 users · ~37.5₫' },
  ],
  metricsNote: 'Official Gate 3 Run #2 (140 cases × 3 runs = 483 turns): 150/150 safety passes, 0/480 model/tech errors, RAGAS Context Recall 0.84 / Relevancy 0.79, p50 3.3s / p95 6.9s. Production pilot: 5 interviewed users, 64 unique visitors, 159 conversations, 0/212 errors over 14 days.',
  secondaryMetrics: `FastAPI V2 Tool-Calling Agent · Dual-Oracle Estimator · Fast-Path Router (<150ms) · Multi-provider Fallback (OpenAI gpt-6-luna → Mistral Small → Gemini 3 Flash → Cohere Command R7B) · TiDB/SQLite · GitHub Actions CI.`,
  tech: ['FastAPI', 'Python 3.11', 'Tool-Calling Agent V2', 'Dual-Oracle Math', 'BM25/FTS5 RAG', 'RAGAS Eval', 'TiDB / SQLite', 'Oracle ARM VPS / Nginx'],
  highlights: [
    { title: 'Production Agent Orchestration & Fallback', description: 'Designed production-grade agent orchestration with tool-calling, <150ms fast-path routing, and multi-provider fallback (OpenAI gpt-6-luna → Mistral Small → Gemini 3 Flash → Cohere Command R7B), achieving 0/212 production errors over 14 days and ~37.5 VND/turn ($1.47 / 1,000 turns).' },
    { title: 'Strict Medical Safety Guardrails (100%)', description: 'Implemented deterministic safety guardrails passing 50/50 cases (150/150 runs) including emergency detection, PII masking, no diagnosis/prescription enforcement, and red-team blocking before LLM invocation.' },
    { title: 'Dual-Oracle Zero-Hallucination Billing', description: 'Built independent estimator_v2 and oracle_v2 calculators using exact integer VND / rational math. Co-pay tables only render when both engines match 100%; any divergence triggers safe refusal.' },
    { title: 'Real-User Pilot & RAGAS Evaluation', description: 'Evaluated on 140 cases × 3 runs (RAGAS Context Recall 0.84, 37/37 RAG numeric check, 88/90 multi-turn context retention, 1,780+ pytest tests) and validated via live outpatient pilot (5 interviews, 64 visitors, 159 conversations, 6 UX iterations).' },
  ],
  links: [
    { label: 'Live Demo (vinas.sunstudy.app)', href: 'https://vinas.sunstudy.app/' },
    { label: 'Official Repo (P-033)', href: 'https://github.com/AI20K-Build-Phase-Cohort-5/P-033' },
  ],
  experienceDescription: `Lead infrastructure and backend for Carevia Gate 3 (VinUni AI Thuc Chien Cohort 5, Project P-033). Shipped FastAPI Agent V2 Tool-Calling, Dual-Oracle billing engine, <150ms Fast-Path router, 1,780+ pytest tests, 50/50 safety guardrails, and live pilot with 64 visitors (0/212 errors).`,
  resumeDescription: `Carevia (vinas.sunstudy.app): Production-ready (Gate 3) AI BHYT healthcare assistant (VinUni AI Cohort 5, Team P-033). Built FastAPI Agent V2, Dual-Oracle billing estimator, <150ms Fast-Path router, 1,780+ tests, 50/50 (150/150) safety guardrails, RAGAS 0.84 recall, p95 6.9s, ~37.5 VND/turn, and 5-user real outpatient pilot (64 visitors, 159 conversations).`,
};

const los = PROJECT_METRICS.lifeOfStudy;

export const LIFE_OF_STUDY: FeaturedProjectData = {
  id: 'life-of-study',
  name: 'Life of Study (Discord Bot & Web)',
  category: 'Discord Study Tracking & KPI Web Platform',
  role: 'Fullstack & Bot Developer',
  summary: 'A synchronized Discord bot and web dashboard for study communities. Tracks real-time voice/camera study sessions, enforces 2-day/weekly/monthly KPIs, manages leave/KPI-reduction approvals with multi-admin voting, and streams music in Discord voice channels.',
  metricsTitle: 'Production metrics (Supabase PostgreSQL · studybot schema)',
  metrics: [
    { label: 'Active tracked members', value: `${number(los.activeMembers)}` },
    { label: 'Voice study segments', value: `${number(los.segments)}` },
    { label: 'Recorded voice study hours', value: `${number(Math.floor(los.recordedHours))}+ hrs` },
    { label: 'Automated pytest coverage', value: '171 tests' },
  ],
  metricsNote: 'Live snapshot from Supabase PostgreSQL (studybot schema with RLS) via VPS (6 Dec 2026). Tracks 461 total member records across 3 Discord guilds, 113 web Pomodoro sessions, and 43 Discord slash commands.',
  secondaryMetrics: `19 PostgreSQL tables · 43 Discord slash commands · 113 web focus sessions · 28 goals & 20 leave/KPI requests · Single-SQL dashboard read (reduced from 35 queries to 3).`,
  tech: ['Python 3.12', 'discord.py[voice]', 'FastAPI', 'React 19', 'Vite 8', 'Supabase PostgreSQL', 'asyncpg', 'Nginx / systemd'],
  highlights: [
    { title: 'Real-Time Voice & Camera Tracking', description: 'Monitors Discord Voice states (Camera/Share Screen required), sends 300s inactivity warnings with 120s grace periods, and merges contiguous 10s checkpoints while excluding game/event channels.' },
    { title: 'Query Latency Optimization', description: 'Refactored dashboard reads from 35 sequential Supabase queries (~24s) down to 3 consolidated PostgreSQL queries (2.0–2.9s) using repeatable-read snapshots.' },
    { title: 'Web-Bot Transaction Sync', description: 'Built React 19 + FastAPI portal with Discord OAuth, shared KPI/leaderboard math, and transactional outbox jobs so web approvals update Discord embeds in place.' },
    { title: 'Reliable Voice Music & Quotas', description: 'Fixed FFmpegOpusAudio metadata leaks and race conditions in voice cleanup, plus PostgreSQL transaction locks enforcing 20 MiB / 10 uploads per day limits.' },
  ],
  links: [{ label: 'focus.sunstudy.app', href: 'https://focus.sunstudy.app' }],
  experienceDescription: `Built and operate Life of Study (focus.sunstudy.app), a Discord bot + FastAPI/React 19 web platform tracking ${number(los.activeMembers)} active members, ${number(los.segments)} voice study segments, and ${number(Math.floor(los.recordedHours))}+ study hours on Supabase PostgreSQL.`,
  resumeDescription: `Life of Study (focus.sunstudy.app): Python discord.py + FastAPI + React 19 + Supabase PostgreSQL. Tracks ${number(los.activeMembers)} active members, ${number(los.segments)} voice segments, ${number(Math.floor(los.recordedHours))}+ study hours, 43 slash commands, and 171 passing pytest tests.`,
};

export const FEATURED_PROJECTS = [CAREVIA, S2G, COGNIASSESS, LIFE_OF_STUDY];
