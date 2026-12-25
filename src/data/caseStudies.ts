export interface CaseStudy {
  slug: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  tags: string[];
  searchKeywords: string[];
  summary: string;
  evidenceUrl?: string;
  architecture: {
    problem: string;
    decision: string;
    tradeOff: string;
    result: string;
  };
  keyTakeaways: string[];
}

const studies: CaseStudy[] = [
  {
    slug: 'oracle-vps-24gb-mariadb-production-architecture',
    title: 'Consolidating S2G onto Local MariaDB on an Oracle ARM 24GB VPS',
    excerpt: 'Migrating 121 relational tables from separate cloud databases to local MariaDB (s2g_unified) on a 4 OCPU / 24 GB Oracle ARM VPS serving 1,420+ clean accounts.',
    readTime: '6 min read',
    date: '2026-11-20',
    tags: ['DevOps', 'Oracle Cloud VPS', 'MariaDB', 'Nginx', 'systemd'],
    searchKeywords: [
      's2g study together architecture',
      'admin s2g study',
      'oracle arm 24gb vps mariadb',
      'nextjs mariadb production ubuntu 24.04',
      'database consolidation migration',
      'self-hosted production operations'
    ],
    summary: 'Consolidated multi-source study platform schemas into s2g_unified running on local MariaDB 11.4 LTS on an Oracle ARM VPS (4 OCPU / 24 GB RAM, Ubuntu 24.04, Nginx, systemd).',
    architecture: {
      problem: 'Prior to 12 Nov 2026, S2G and SunStudy ran on separate TiDB Cloud databases. As S2G grew from 116 clean accounts (Aug 2026) to over 1,000 accounts, relying solely on external databases complicated cross-deployment consolidation and monthly season settlements.',
      decision: 'Provisioned local MariaDB (s2g_unified, DATABASE_MODE=local-mariadb) on the Oracle ARM 24 GB VPS, retained full snapshot schemas (archive_s2g_20261112 and archive_sunstudy_20261112) for reconciliation, and served Next.js + Express via Nginx and systemd.',
      tradeOff: 'Accepted single-node VPS database operations and manual backup/rollback responsibility instead of managed multi-region serverless scaling; in return, eliminated external TiDB fallback dependencies and gained full control over migrations.',
      result: 'Stable operation across 121 tables with 1,420 clean registered accounts, 41,338+ positive-duration study sessions (47,910+ recorded hours), and 0.016s aggregate audit queries.'
    },
    keyTakeaways: [
      'Always retain pre-cutover archive schemas (archive_s2g_20261112) to verify data integrity and enable safe reconciliation.',
      'Keep test environments isolated and apply only reviewed, additive migrations in production.',
      'Verify production growth and engagement with read-only aggregate SQL rather than landing-page estimates.'
    ]
  },
  {
    slug: 'socket-io-realtime-buffer-study-rooms',
    title: '60s Write Buffering & Server-Anchored Timers for Real-Time Study Rooms',
    excerpt: 'Separating the Express + Socket.IO server, buffering timer heartbeats into 60-second DB flushes with Redis caching, and handling mobile sleep & reconnects.',
    readTime: '5 min read',
    date: '2026-11-15',
    tags: ['WebSocket', 'Socket.IO', 'Node.js', 'Redis', 'Real-time'],
    searchKeywords: [
      'socket.io heartbeat write buffer',
      'realtime study room architecture',
      'server time reconciliation nodejs',
      'redis leaderboard caching'
    ],
    summary: 'Built a dedicated Express + Socket.IO runtime using 60-second heartbeat write buffering, server-time reconciliation, and Redis caching to keep live timers smooth without overloading MariaDB.',
    architecture: {
      problem: 'In real-time study rooms, hundreds of learners run Pomodoro and Stopwatch timers concurrently. Writing every heartbeat directly to the database or trusting client device clocks causes continuous write pressure and drift when mobile screens sleep or connections drop.',
      decision: 'Isolated a dedicated Express + Socket.IO server that buffers timer heartbeats in memory and flushes database writes every 60 seconds, paired with Redis caches for user/team/leaderboard lookups and server-anchored time reconciliation.',
      tradeOff: 'If the Node.js process crashes unexpectedly mid-cycle, up to 60 seconds of un-flushed heartbeat delta may require session recovery; accepted this bounded window to avoid continuous row writes to study_sessions.',
      result: 'Sustained 950 activated learners (66.9% activation from clean registrations) and 623 multi-day returning learners, reaching 12,837 sessions (12,975.6 recorded hours) in the first 25 days of Dec 2026.'
    },
    keyTakeaways: [
      'Buffer timer heartbeats into 60s flushes and pair with Redis caches to reduce repeated relational DB work.',
      'Use server-time reconciliation instead of trusting client clocks across mobile sleep and tab switches.',
      'Filter out zero-duration timer starts (duration_seconds = 0) when reporting completed study sessions.'
    ]
  },
  {
    slug: 'supabase-query-latency-optimization-life-of-study',
    title: 'Cutting Dashboard Latency from 24s (35 Queries) to ~2.5s on Supabase',
    excerpt: 'Real optimization case study on Life of Study (focus.sunstudy.app): diagnosing 35 sequential Session Pooler reads, consolidating to 3 SQL queries, and fixing voice race conditions.',
    readTime: '6 min read',
    date: '2026-11-24',
    tags: ['PostgreSQL', 'Supabase', 'FastAPI', 'Performance', 'discord.py'],
    searchKeywords: [
      'supabase session pooler latency',
      'postgresql query consolidation python',
      'discord.py voice tracking',
      'fastapi performance optimization'
    ],
    summary: 'Resolved 23.7–24.1s dashboard load times and Discord voice/music race conditions for Life of Study (368 active members, 3,054+ voice hours) running on a 1 GB RAM VPS.',
    architecture: {
      problem: 'The initial dashboard issued ~35 sequential Supabase reads; each round-trip from the VPS to the eu-west-1 Session Pooler took ~0.7s, totaling 23.7–24.1s. Token refreshes also triggered overlapping requests that canceled each other.',
      decision: 'Consolidated all 4 KPI periods, charts, and personal summaries into a single repeatable-read PostgreSQL snapshot, reducing dashboard API reads to 3 queries total. Added request sequence + AbortController on the client and moved voice idle_cleanup checks inside per-member locks.',
      tradeOff: 'Consolidated SQL CTEs are harder to maintain and require Web and Discord Bot to share identical KPI/rank calculation logic (verified 100% consistent across 149 members in the same snapshot).',
      result: 'Dashboard API latency dropped from 23.7–24.1s to 2.0–2.9s (2.7–3.1s measured on VPS with 3 DB reads), weekly bot leaderboard reads dropped to 0.733s, and all 171 pytest tests plus Chrome checks pass.'
    },
    keyTakeaways: [
      'Cross-region round-trips (~0.7s/query) compound into 24s+ stalls under sequential query patterns.',
      'Web portals and bots must share one source of truth for KPI calculations and repeatable-read snapshots.',
      'Async voice tasks need per-member locks and playback IDs so stale callbacks never cancel new tracks.'
    ]
  },
  {
    slug: 'ai-medical-rag-langgraph-fastapi-vinuni',
    title: 'Carevia: policy guardrails, provider recovery and operational evidence',
    excerpt: 'Extending an official team release with versioned policy validation, request-local telemetry, failover diagnosis and isolated deployment. Results distinguish the team baseline, broad replay and focused checks.',
    readTime: '7 min read',
    date: '2026-12-07',
    tags: ['Agent Reliability', 'Guardrails', 'FastAPI', 'Observability'],
    searchKeywords: ['tool calling policy validation', 'provider failover history', 'carevia lab observability', 'dual oracle deterministic calculator'],
    summary: 'Backend/infrastructure work in a four-person team, followed by an independent Lab extension of the official Gate 3 release. The public case study includes architecture, incident write-ups and machine-readable evidence.',
    evidenceUrl: 'https://cvia.sunstudy.app/case-study.html',
    architecture: {
      problem: 'A successful greeting does not verify recovery after a tool call. Real-model safety replay exposed an OpenAI-to-Gemini tool-history incompatibility, and a later replay exposed an unsupported referral assumption in estimation.',
      decision: 'Added a provider-specific history adapter, input/tool/output policies with version fingerprints, schema and evidence validation before deterministic calculation, and metadata-only traces. Deployed a separate service and database with admission limits and backup/restore checks.',
      tradeOff: 'Rule and regex checks cover defined patterns. The Lab still shares provider quota, cost remains an estimate, and request limits are not a hard spending cap. Full-host recovery, off-host retention and usage-based SLOs remain future work.',
      result: 'V2/supporting-service regression recorded 1,981 passed and 1 skipped; golden numeric checks 110/110; real-API failover probes 3/3. Earlier broad safety was 49/50 across three repeats with 0 technical errors in 153 turns; focused checks after the referral fix were 5/5 across three repeats. The pre-publish full-repository run retained five baseline V1 failures. Historical team Gate 3 safety was 50/50 across 150 repeats.'
    },
    keyTakeaways: [
      'Verify failure recovery with tool history present; do not infer it from a greeting smoke test.',
      'Validate the evidence behind tool arguments as well as their JSON schema.',
      'Keep policy, deployment and evaluation fingerprints, and report scopes separately.',
      'Use deterministic integer/rational arithmetic for estimates and refuse on calculator disagreement.'
    ]
  }
];

export const CASE_STUDIES = [...studies.slice(-1), ...studies.slice(0, -1)];
