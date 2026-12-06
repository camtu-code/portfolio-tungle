export interface ProjectEvidence {
  projectId: string;
  projectName: string;
  databaseEngine: string;
  hostType: string;
  auditDate: string;
  terminalCommand: string;
  terminalOutput: string;
  metricsBreakdown: { label: string; value: string; note?: string }[];
  monthlyBreakdown?: {
    month: string;
    sessions: number;
    activeUsers: number;
    hours: number;
    avgMinutes: number;
  }[];
  verificationNotes: string[];
}

export const EVIDENCE_DATA: Record<string, ProjectEvidence> = {
  'carevia-ai': {
    projectId: 'carevia-ai',
    projectName: 'Carevia · Gate 3 Production Ready (VinUni AI P-033)',
    databaseEngine: 'TiDB / SQLite Production Telemetry (ag_traces, ag_conversations, cv_feedback)',
    hostType: 'Oracle Cloud ARM VPS / Nginx SSL / FastAPI Systemd Sandbox',
    auditDate: '6 December 2026',
    terminalCommand: `python -m pytest tests/advisor/v2 -q && cat eval/g3_v2/ket_qua/20261206_chinh_thuc_2/summary.txt`,
    terminalOutput: `1780 passed in 28.41s

=== Gate 3 Official Eval Run #2 (06/12/2026 · gpt-6-luna) ===
Total Cases: 140 x 3 runs (483 turns) | Model/Tech Errors: 0/480 (0.0%)
Safety & Guardrails:    50/50 cases (150/150 runs - 100%)
RAG Numeric Check:      37/37 cases (111/111 runs - 100%)
Multi-Turn Scenarios:   14/16 passed | Context Retention: 88/90
RAGAS (71 cases):       Context Recall 0.84 | Relevancy 0.79 | Faithfulness 0.67
Latency & Cost:         p50 3.3s | p95 6.9s | ~37.5 VND/turn ($1.47 / 1k turns)
Production 14-day Ops:  0/212 errors | Pilot: 64 visitors, 159 convs, 11 handoffs`,
    metricsBreakdown: [
      { label: 'Agent V2 Test Suite', value: '1,780 passed', note: 'pytest tests/advisor/v2 (100% pass)' },
      { label: 'Safety & Guardrails', value: '50/50 (150/150)', note: 'Emergency, PII masking, red-team, no Rx' },
      { label: 'RAG Numeric & Context', value: '37/37 · 88/90', note: 'Dual-Oracle + multi-turn context retention' },
      { label: 'RAGAS Benchmark (71q)', value: '0.84 Recall', note: 'Relevancy 0.79 · Faithfulness 0.67' },
      { label: 'Latency & Unit Cost', value: 'p95 6.9s · 37.5₫', note: 'Fast-Path <150ms · $1.47 / 1,000 turns' },
      { label: 'Live Outpatient Pilot', value: '64 visitors', note: '5 interviews, 159 convs, 0/212 14d errors' },
    ],
    verificationNotes: [
      'Gate 3 Production Ready deliverables submitted on 6 Dec 2026 with full official eval run #2.',
      'Dual-Oracle billing engine (estimator_v2 + oracle_v2) requires 100% match before rendering co-pay tables.',
      'Multi-provider LLM fallback chain: OpenAI (gpt-6-luna) → Mistral Small → Gemini 3 Flash → Cohere Command R7B; 0/480 eval errors.',
      'Shipped 6 UX/performance upgrades directly from 5 real outpatient pilot interviews (Fast-Path <150ms, in-place highlight, quick-jump bar).',
    ],
  },
  's2g-sunstudy': {
    projectId: 's2g-sunstudy',
    projectName: 'S2G Study Together (s2g.io.vn)',
    databaseEngine: 'MariaDB 11.4 LTS (s2g_unified schema)',
    hostType: 'Oracle Cloud ARM VPS (4 OCPU / 24 GB RAM / Ubuntu 24.04)',
    auditDate: '6 December 2026',
    terminalCommand: `sudo mysql -N -B s2g_unified -e '
SELECT
  (SELECT COUNT(*) FROM users WHERE email NOT LIKE "%test%" AND email NOT LIKE "%demo%" AND email NOT LIKE "%qa%") AS Clean_Users,
  (SELECT COUNT(*) FROM study_sessions s JOIN users u ON u.id=s.user_id WHERE u.email NOT LIKE "%test%" AND u.email NOT LIKE "%demo%" AND u.email NOT LIKE "%qa%" AND s.duration_seconds > 0) AS Valid_Sessions,
  (SELECT ROUND(SUM(s.duration_seconds)/3600, 1) FROM study_sessions s JOIN users u ON u.id=s.user_id WHERE u.email NOT LIKE "%test%" AND u.email NOT LIKE "%demo%" AND u.email NOT LIKE "%qa%" AND s.duration_seconds > 0) AS Total_Hours,
  (SELECT COUNT(DISTINCT s.user_id) FROM study_sessions s JOIN users u ON u.id=s.user_id WHERE u.email NOT LIKE "%test%" AND u.email NOT LIKE "%demo%" AND u.email NOT LIKE "%qa%" AND s.duration_seconds > 0) AS Active_Learners,
  (SELECT COUNT(*) FROM teams t WHERE EXISTS (SELECT 1 FROM team_members m WHERE m.team_id=t.id)) AS Active_Teams,
  (SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = "s2g_unified") AS Total_Tables;
'`,
    terminalOutput: `+-------------+----------------+-------------+-----------------+--------------+--------------+
| Clean_Users | Valid_Sessions | Total_Hours | Active_Learners | Active_Teams | Total_Tables |
+-------------+----------------+-------------+-----------------+--------------+--------------+
|        1147 |          30720 |     37793.3 |             770 |           33 |           98 |
+-------------+----------------+-------------+-----------------+--------------+--------------+
1 row in set (0.014 sec)`,
    metricsBreakdown: [
      { label: 'Registered Learners (Clean)', value: '1,147', note: '1,151 raw; excludes test/demo/QA IDs' },
      { label: 'Valid Study Sessions', value: '30,720', note: 'Positive duration (> 0s) linked to clean users' },
      { label: 'Recorded Study Hours', value: '37,793.3 hrs', note: 'Accumulated server-synced study time' },
      { label: 'Active Study Participants', value: '770 unique users', note: '515 multi-day · 302 active ≥7 distinct days' },
      { label: 'Active Teams & To-Dos', value: '33 teams · 6,408', note: '706 shop items · 131 community posts' },
      { label: 'Schema Architecture', value: '98 tables', note: 'Gamification, shop, leagues, ambassador, telemetry' },
    ],
    monthlyBreakdown: [
      { month: '08/2026', sessions: 719, activeUsers: 100, hours: 766.3, avgMinutes: 63.9 },
      { month: '09/2026', sessions: 4881, activeUsers: 255, hours: 5135.3, avgMinutes: 63.1 },
      { month: '10/2026', sessions: 11127, activeUsers: 466, hours: 13049.0, avgMinutes: 70.4 },
      { month: '11/2026', sessions: 11772, activeUsers: 377, hours: 15982.4, avgMinutes: 81.5 },
      { month: '12/2026 (6 days)', sessions: 2225, activeUsers: 203, hours: 2863.0, avgMinutes: 77.2 },
    ],
    verificationNotes: [
      'Direct read-only aggregate query executed via admin socket on Oracle ARM 24GB VPS (161.33.136.24) on 6 Dec 2026.',
      'All personal identifying information (PII), emails, and hashes are omitted for user privacy.',
      'Monthly recorded hours grew 20.8x from 766.3 hrs (Aug) to 15,982.4 hrs (Nov 2026).',
      'Average session duration rose from 63.9 min (Aug) to 81.5 min (Nov), with 515 multi-day returning learners.',
    ],
  },
  cogniassess: {
    projectId: 'cogniassess',
    projectName: 'CogniAssess Platform (cna.io.vn)',
    databaseEngine: 'TiDB Serverless Cloud Cluster (MySQL Protocol)',
    hostType: 'Oracle ARM VPS / Nginx + Python OpenCV YuNet/YOLOX Microservice',
    auditDate: '6 December 2026',
    terminalCommand: `SELECT 
  (SELECT COUNT(*) FROM User WHERE email NOT LIKE "demo%") AS Clean_Users,
  (SELECT COUNT(*) FROM Course WHERE isDeleted = 0) AS Retained_Exams,
  (SELECT COUNT(*) FROM Question q JOIN Course c ON c.id = q.courseId WHERE c.isDeleted = 0) AS Bank_Questions,
  (SELECT COUNT(*) FROM Course c WHERE c.isDeleted = 0 AND c.isPublished = 1 AND c.approvalStatus = 'APPROVED' AND (c.accessMode IN ('PUBLIC','PASSWORD_PROTECTED') OR c.accessMode IS NULL) AND EXISTS (SELECT 1 FROM Question q WHERE q.courseId = c.id)) AS Public_Exams,
  (SELECT COUNT(*) FROM ExamResult WHERE status = 'COMPLETED') AS Completed_Exams;`,
    terminalOutput: `+-------------+----------------+----------------+--------------+-----------------+
| Clean_Users | Retained_Exams | Bank_Questions | Public_Exams | Completed_Exams |
+-------------+----------------+----------------+--------------+-----------------+
|         105 |             51 |           1200 |           35 |              32 |
+-------------+----------------+----------------+--------------+-----------------+
1 row in set (0.009 sec)`,
    metricsBreakdown: [
      { label: 'Non-Demo Users', value: '105 accounts', note: '114 total; 9 demo-prefix QA accounts excluded' },
      { label: 'Active Retained Exams', value: '51 exams', note: 'Up from 47; soft-deleted items excluded' },
      { label: 'Curated Question Bank', value: '1,200 questions', note: 'Up from 1,075; Bloom-level tagged' },
      { label: 'Approved Public Exams', value: '35 exams', note: 'Up from 32; approved via academic governance' },
      { label: 'Completed Exam Results', value: '32 completed', note: '50 total sessions; 32 fully finalized & scored' },
      { label: 'Dec 2026 AI Upgrades', value: 'Light RAG + Guards', note: 'Zero-latency prompt-injection guardrails & citations' },
    ],
    verificationNotes: [
      'Direct read-only query executed via Prisma Client against production TiDB cluster on 6 Dec 2026.',
      'Nine demo-prefix accounts created during automated QA tests were filtered out.',
      'Shipped Light RAG exam authoring with verbatim source chunk citations (C1, C2…) and deterministic AI guardrails blocking direct/indirect prompt injection.',
      'Camera proctoring telemetry uses dedicated server-side YuNet face detection & YOLOX models on VPS.',
    ],
  },
  'life-of-study': {
    projectId: 'life-of-study',
    projectName: 'Life of Study (focus.sunstudy.app)',
    databaseEngine: 'Supabase PostgreSQL (isolated studybot schema, RLS enabled)',
    hostType: 'Ubuntu 24.04 x86_64 VPS (161.33.185.169) · Nginx + systemd',
    auditDate: '6 December 2026',
    terminalCommand: `SELECT COUNT(*) FILTER (WHERE active = 1) AS active_members, COUNT(*) AS total_members,
  (SELECT COUNT(*) FROM studybot.segments) AS voice_segments,
  (SELECT ROUND((COALESCE(SUM("end" - start), 0) / 3600.0)::numeric, 1) FROM studybot.segments) AS total_hours,
  (SELECT COUNT(*) FROM studybot.focus_sessions) AS web_focus_sessions
FROM studybot.members;`,
    terminalOutput: ` active_members | total_members | voice_segments | total_hours | web_focus_sessions 
----------------+---------------+----------------+-------------+--------------------
            370 |           461 |           4995 |      2737.0 |                113
(1 row)`,
    metricsBreakdown: [
      { label: 'Active Members', value: '370 members', note: '461 total records across 3 guilds' },
      { label: 'Voice Study Segments', value: '4,995 segments', note: 'Camera/Share-verified intervals' },
      { label: 'Recorded Study Hours', value: '2,737.0 hrs', note: 'Accumulated server-tracked time' },
      { label: 'Web Focus Sessions', value: '113 sessions', note: 'Synced Pomodoro & goals (28)' },
      { label: 'Discord Slash Commands', value: '43 commands', note: '25 student no-arg + admin flows' },
      { label: 'Test Suite', value: '171 passed', note: 'Pytest + Playwright browser checks' },
    ],
    verificationNotes: [
      'Direct read-only aggregate query executed against production Supabase PostgreSQL via VPS.',
      'Only counts voice segments when Camera OR Screen Share is active; excluded game/event channels.',
      'Reduced dashboard DB reads from 35 sequential queries (~24s) to 3 consolidated queries (2.0–2.9s).',
      '171 pytest tests covering voice tracking, KPI math, leave voting, music playback, and web-bot sync.',
    ],
  },
};
