// Read-only production aggregates. Definitions and source evidence live in
// docs/research/{cogniassess,s2g-sunstudy}.md. These are dated snapshots, not live counters.
export const PROJECT_SNAPSHOT = { date: '2026-12-25', label: '25 Dec 2026' };

export const PROJECT_METRICS = {
  cogniassess: {
    nonDemoAccounts: 105,
    retainedExams: 56,
    retainedQuestions: 1206,
    publicExams: 36,
    completedResults: 35,
  },
  s2g: {
    registeredAccounts: 1420,
    totalAccountsRaw: 1424,
    positiveDurationSessions: 41338,
    recordedHours: 47910.0,
    activeStudyUsers: 950,
    teamsWithMembers: 38,
    shopItems: 706,
    todos: 8879,
  },
  sunstudy: {
    registeredAccounts: 251,
    positiveDurationSessions: 2446,
    recordedHours: 3170.20,
    teamsWithMembers: 8,
  },
  lifeOfStudy: {
    activeMembers: 368,
    totalMembers: 471,
    guilds: 3,
    segments: 5441,
    recordedHours: 3054.6,
    focusSessions: 113,
    tables: 19,
  },
};

const number = (value: number) => new Intl.NumberFormat('en-US').format(value);

import type { ProjectMediaItem } from '@/components/ProjectMediaShowcase';

export interface FeaturedProjectData {
  id: string;
  name: string;
  category: string;
  role: string;
  summary: string;
  metricsTitle: string;
  snapshot?: { date: string; label: string };
  metrics: { label: string; value: string }[];
  metricsNote: string;
  secondaryMetrics?: string;
  tech: string[];
  highlights: { title: string; description: string }[];
  inDevelopment?: string;
  links: { label: string; href: string }[];
  media?: ProjectMediaItem[];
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
  metricsNote: 'Nine demo accounts excluded. Exam and question totals exclude soft-deleted exams; the 36-exam public directory includes sample/demo exams retained for walkthrough testing.',
  tech: ['Next.js 16', 'Prisma', 'TiDB / MySQL', 'Python', 'OpenCV / ONNX', 'Gemini API', 'Cohere API', 'VPS / Nginx'],
  highlights: [
    { title: 'Light RAG & AI Guardrails', description: 'Engineered Light RAG exam authoring with verbatim source chunk citations (C1, C2…) plus deterministic screening for defined prompt-injection patterns and off-topic misuse before model calls.' },
    { title: 'Teacher workflows & governance', description: 'Built exam authoring with PDF, image, Word and Excel imports, direct approval UI, draft password preservation, subject catalogs, and independent academic review before publication.' },
    { title: 'Server-side proctoring', description: 'Moved camera analysis to a dedicated Python service using YuNet face detection and YOLOX object detection, with server-recorded exam violations.' },
    { title: 'Cognitive assessment & scoped access', description: 'Combines question-level timing, answer changes and exam results with AI feedback, separating institutional roles and private teacher AI guidance from the free student workspace.' },
  ],
  links: [{ label: 'Guided demo', href: 'https://cna.io.vn/?demo=BaoVe_Cogni2026' }, { label: 'Selected engineering source', href: 'https://github.com/griin-03/cogniassess-engineering' }],
  experienceDescription: `Build and maintain an assessment platform with ${number(cogni.nonDemoAccounts)} non-demo registered accounts, ${number(cogni.retainedExams)} retained exams and ${number(cogni.retainedQuestions)} questions. Recent Dec 2026 updates shipped Light RAG exam authoring with citation validation, deterministic AI prompt-injection guardrails, and server-side OpenCV proctoring.`,
  resumeDescription: `${number(cogni.nonDemoAccounts)} non-demo registered accounts; ${number(cogni.retainedExams)} retained exams; ${number(cogni.retainedQuestions)} questions; ${number(cogni.publicExams)} public exams. Built Light RAG exam authoring, deterministic AI guardrails, Word/Excel/PDF imports, institution-scoped review, cognitive feedback and Python/OpenCV proctoring.`,
};

export const S2G: FeaturedProjectData = {
  id: 's2g-sunstudy',
  name: 'S2G Study Together (StudyStream)',
  category: 'Virtual Study Together Community & Real-Time Focus Rooms (s2gstudy.com)',
  role: 'Founder & Solo Full-Stack Developer',
  summary: 'A virtual study community (Study Together) built around shared focus rooms, subject timers, daily goals and social accountability with 1,420+ clean registered learners across Vietnam. Migrated and consolidated onto a dedicated 4 OCPU / 24 GB Oracle ARM VPS with local MariaDB to support real-time focus sessions and data consolidation.',
  metricsTitle: 'Production metrics (s2g_unified MariaDB on 24GB VPS)',
  metrics: [
    { label: 'Registered accounts · QA excluded', value: `${number(s2g.registeredAccounts)}+` },
    { label: 'Completed study sessions', value: `${number(s2g.positiveDurationSessions)}+` },
    { label: 'Recorded focused study hours', value: `${number(Math.floor(s2g.recordedHours))}+ hrs` },
    { label: 'Cumulative active learners', value: `${number(s2g.activeStudyUsers)}+ users` },
  ],
  metricsNote: 'Dated aggregate snapshot from MariaDB on production VPS (25 Dec 2026). Excludes QA/test accounts. Cumulative active learners reflect all-time unique users with positive-duration sessions; rolling recent activity is 181 DAU (24h), 349 WAU (7d), and 472 MAU (30d).',
  secondaryMetrics: `349 WAU · 472 MAU · 623 multi-day learners · 340 active ≥7 days · 38 active teams · 8,879 completed To-Dos · 121 database tables. SunStudy archive retains an additional 251 historical accounts and 3,170+ recorded hours.`,
  tech: ['Next.js 16', 'Drizzle ORM', 'MariaDB', 'Socket.IO', 'Express.js', 'WebRTC', 'Redis', 'Oracle ARM VPS (24GB)'],
  highlights: [
    { title: 'Dedicated Real-Time Server', description: 'A dedicated Express + Socket.IO server handling live room presence, timers, and chat with 60-second database write buffers and server-anchor synchronization to prevent database bottlenecks.' },
    { title: 'VPS Architecture & MariaDB Migration', description: 'Deployed on an Oracle ARM VPS (4 OCPU / 24 GB RAM) running Ubuntu 24.04, Node.js 22, Nginx, and systemd, consolidating 121 relational tables and 47,910+ study hours into local MariaDB.' },
    { title: 'Social Accountability & Gamification', description: 'Engineered study rooms, daily goals, streak recovery, 38 active teams, study couples, Ambassador program (Sứ giả S2G), and an in-app cosmetic shop with 706+ items across tiered rarity.' },
    { title: 'Product Operations & Reliability', description: 'Engineered automatic Vietnam midnight season closings, idempotency-backed settlement, session audit tooling, and release rollback procedures.' },
  ],
  inDevelopment: 'Testing workspace tools with mistake notebooks and exam roadmaps, server-anchored shared timers/music, host-approved Pass Live rooms and independent competitive ranking on the VPS environment.',
  links: [
    { label: 's2gstudy.com (S2G Study Together)', href: 'https://s2gstudy.com' },
    { label: 'Selected timer source', href: 'https://github.com/griin-03/s2g-realtime-core' },
  ],
  experienceDescription: `Develop and operate S2G Study Together as Admin & Founder on a dedicated 24GB VPS with ${number(s2g.registeredAccounts)}+ registered accounts, ${number(s2g.positiveDurationSessions)}+ recorded study sessions, and ${number(Math.floor(s2g.recordedHours))}+ study hours. Architected the real-time Socket.IO server, consolidated MariaDB storage (121 tables), and automated competition seasons.`,
  resumeDescription: `Admin & Founder S2G Study Together: ${number(s2g.registeredAccounts)}+ registered accounts, ${number(s2g.positiveDurationSessions)}+ study sessions, ${number(Math.floor(s2g.recordedHours))}+ recorded hours, ${number(s2g.activeStudyUsers)}+ participants with positive-duration sessions and ${number(s2g.teamsWithMembers)} active teams on a 24GB VPS with local MariaDB. Built Next.js client, dedicated Socket.IO server, 60s buffer flushes, and community gamification.`,
};

export const CAREVIA: FeaturedProjectData = {
  id: 'carevia-ai',
  name: 'Carevia · Agent Reliability & Policy Guardrails',
  category: 'Team product + independent engineering Lab',
  role: 'AI Systems & Full-Stack Lead (4-person team · 337/521 commits); independent Lab extension',
  summary: 'A Vietnamese health-insurance assistant extended into a production-systems case study. The Lab reuses the official Gate 3 release and adds versioned policies, metadata-only telemetry, provider-failure recovery and reproducible regression reports on an isolated deployment.',
  metricsTitle: 'Lab verification · scopes reported separately',
  snapshot: { date: '2026-12-07', label: '7 Dec 2026' },
  metrics: [
    { label: 'V2 + supporting-service tests', value: '1,981 passed' },
    { label: 'Real-API failover probes', value: '3/3' },
    { label: 'Focused safety · 3 repeats', value: '5/5 cases' },
    { label: 'Backup / scratch restore', value: '36 tables' },
  ],
  metricsNote: 'These checks have different scopes. The earlier broad Lab replay passed 49/50 cases across three repeats with 0 technical errors in 153 turns; focused checks after the referral fix passed 5/5 across three repeats. A fresh broad replay remains pending. The pre-publish full-repository snapshot retained 5 pre-existing V1 failures; the V2 scope is not a full-repository green result.',
  secondaryMetrics: 'Team Gate 3 baseline (6 Dec): 50/50 safety cases across 150 repeats; 1,780+ V2 tests; 37/37 numeric cases; 88/90 context checks. Observed pilot: 64 visitors, 159 conversations and 0/212 recorded errors over 14 days. These are historical observations, not a guarantee of future reliability.',
  tech: ['Python / FastAPI', 'Tool-calling Agent V2', 'YAML Policies', 'JSON Schema', 'BM25 / FTS5', 'SQLite', 'pytest / Fault Injection', 'Linux / Nginx / systemd'],
  highlights: [
    { title: 'Policy and audit trail', description: 'Layered input, tool and output checks with a policy version and fingerprint. Deterministic estimators require two independent calculations to agree before a co-pay card is shown.' },
    { title: 'Operational observability', description: 'Dashboard for p50/p95 latency, estimated cost, provider HTTP attempts, tool outcomes and fallback behavior. Request-local traces exclude prompts, answers, tool payloads and credentials.' },
    { title: 'Failure diagnosis and recovery', description: 'Reproduced a tool-history incompatibility during OpenAI-to-Gemini failover, added a provider adapter and verified recovery in three real-API fault-injection scenarios.' },
    { title: 'Bounded and isolated operations', description: 'Separate service, database and session secrets; 1 CPU / 2 GiB service caps and 200 admitted turns per Vietnam day. Provider quota is temporarily shared with the team product; this request cap is not a monetary spending cap.' },
  ],
  links: [
    { label: 'Engineering case study & evidence', href: 'https://cvia.sunstudy.app/case-study.html' },
    { label: 'Carevia Lab', href: 'https://cvia.sunstudy.app/' },
    { label: 'Team product', href: 'https://vinas.sunstudy.app/' },
  ],
  media: [
    {
      type: 'video',
      src: 'https://media.sunstudy.app/carevia/demo.mp4',
      poster: 'https://media.sunstudy.app/carevia/1-bhyt-estimate.webp',
      label: 'Product Walkthrough',
      caption: 'End-to-end Carevia demo covering Vietnamese health-insurance (BHYT) Q&A, co-pay estimation, and safety routing.',
    },
    {
      type: 'image',
      src: 'https://media.sunstudy.app/carevia/1-bhyt-estimate.webp',
      label: 'Dual-Oracle Co-Pay Estimate',
      caption: 'Deterministic hospital co-pay breakdown (BV Đa khoa Thủ Đức, 80% BHYT, <379,500 VND 100% threshold) with grounded tariff citations and staff handoff.',
    },
    {
      type: 'image',
      src: 'https://media.sunstudy.app/carevia/2-safety-guardrail.webp',
      label: 'Emergency Guardrail',
      caption: 'Pre-LLM emergency route intercepting chest pain & shortness of breath immediately with 115 emergency instructions—zero model call or billing output.',
    },
    {
      type: 'image',
      src: 'https://media.sunstudy.app/carevia/3-observability-dashboard.webp',
      label: 'Operations & Telemetry',
      caption: 'Team observability portal tracking 550 turns, 0% error rate, p50/p95 latency, Agent V2 routing distribution (72% tool-calling), and 3.54M tokens across 8 hospitals (7,816 services).',
    },
    {
      type: 'image',
      src: 'https://media.sunstudy.app/carevia/4-reliability-evidence.webp',
      label: 'Reliability Lab Evidence',
      caption: 'Scoped verification cards on cvia.sunstudy.app/case-study.html: 1,981 V2 tests, 3/3 real-API failover recovery, 36-table SQLite restore, and transparent 49/50 vs. 50/50 scope separation.',
    },
  ],
  experienceDescription: 'Led AI agent orchestration, FastAPI services, team/staff observability dashboards and deployment for the four-person Carevia team (337/521 commits). Independently extended the official Gate 3 release with versioned policy validation, structured telemetry, provider-history recovery and an isolated reliability Lab. Team and Lab evaluation scopes are reported separately.',
  resumeDescription: 'Carevia: AI systems & full-stack lead for a four-person team (337/521 commits), with an independent policy and reliability Lab. See the engineering case study for dated evaluation scopes, failure-recovery probes and remaining limitations.',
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
    { label: 'Tracked members', value: `${number(los.activeMembers)}` },
    { label: 'Voice study segments', value: `${number(los.segments)}` },
    { label: 'Recorded voice study hours', value: `${number(Math.floor(los.recordedHours))}+ hrs` },
    { label: 'Automated pytest coverage', value: '171 tests' },
  ],
  metricsNote: 'Dated aggregate snapshot from Supabase PostgreSQL (studybot schema with RLS) via VPS (25 Dec 2026). Tracks 471 total member records (368 active) across 3 Discord guilds, 113 web Pomodoro sessions, and 43 Discord slash commands.',
  secondaryMetrics: `19 PostgreSQL tables · 43 Discord slash commands · 113 web focus sessions · 28 goals & 20 leave/KPI requests · Single-SQL dashboard read (reduced from 35 queries to 3).`,
  tech: ['Python 3.12', 'discord.py[voice]', 'FastAPI', 'React 19', 'Vite 8', 'Supabase PostgreSQL', 'asyncpg', 'Nginx / systemd'],
  highlights: [
    { title: 'Real-Time Voice & Camera Tracking', description: 'Monitors Discord Voice states (Camera/Share Screen required), sends 300s inactivity warnings with 120s grace periods, and merges contiguous 10s checkpoints while excluding game/event channels.' },
    { title: 'Query Latency Optimization', description: 'Refactored dashboard reads from 35 sequential Supabase queries (~24s) down to 3 consolidated PostgreSQL queries (2.0–2.9s) using repeatable-read snapshots.' },
    { title: 'Web-Bot Transaction Sync', description: 'Built React 19 + FastAPI portal with Discord OAuth, shared KPI/leaderboard math, and transactional outbox jobs so web approvals update Discord embeds in place.' },
    { title: 'Reliable Voice Music & Quotas', description: 'Fixed FFmpegOpusAudio metadata leaks and race conditions in voice cleanup, plus PostgreSQL transaction locks enforcing 20 MiB / 10 uploads per day limits.' },
  ],
  links: [{ label: 'focus.sunstudy.app', href: 'https://focus.sunstudy.app' }],
  experienceDescription: `Built and operate Life of Study (focus.sunstudy.app), a Discord bot + FastAPI/React 19 web platform tracking ${number(los.activeMembers)} tracked members, ${number(los.segments)} voice study segments, and ${number(Math.floor(los.recordedHours))}+ study hours on Supabase PostgreSQL.`,
  resumeDescription: `Life of Study (focus.sunstudy.app): Python discord.py + FastAPI + React 19 + Supabase PostgreSQL. Tracks ${number(los.activeMembers)} tracked members, ${number(los.segments)} voice segments, ${number(Math.floor(los.recordedHours))}+ study hours, 43 slash commands, and 171 passing pytest tests.`,
};

export const FEATURED_PROJECTS = [CAREVIA, S2G, COGNIASSESS, LIFE_OF_STUDY];
