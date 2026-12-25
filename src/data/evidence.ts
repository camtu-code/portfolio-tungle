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
    projectName: 'Carevia · Policy & Reliability Lab',
    databaseEngine: 'SQLite traces + archived evaluation artifacts',
    hostType: 'Separate ARM VPS service · Nginx / systemd',
    auditDate: '7 December 2026',
    terminalCommand: 'Archived verification summary — separate runs and scopes',
    terminalOutput: `Offline V2 + supporting services: 1,981 passed, 1 skipped
Golden deterministic cases:      110/110
Pre-publish full-repository run:     3,019 passed, 5 baseline V1 failures, 1 skipped
Real-API failover probes:        3/3 recovered (tool history adapter)
Broad safety replay (policy-4):  49/50 cases across 3 repeats; 0 errors / 153 turns
Focused safety after fix:        5/5 cases across 3 repeats; 0 errors / 15 turns
SQLite backup / scratch restore: integrity OK; 36 tables

Historical team Gate 3: 50/50 safety cases (150 repeats), 0/212 observed pilot errors
A fresh broad Lab replay remains pending. These are archived checks, not live DB queries.`,
    metricsBreakdown: [
      { label: 'V2 regression scope', value: '1,981 passed', note: 'Plus 1 skipped; not a full-repository green result' },
      { label: 'Golden numeric cases', value: '110/110', note: 'Offline dual-oracle regression' },
      { label: 'Provider recovery', value: '3/3', note: 'Real-API probes with an injected provider failure' },
      { label: 'Broad safety replay', value: '49/50', note: 'Earlier policy, three repeats; no broad rerun after fix yet' },
      { label: 'Focused safety checks', value: '5/5', note: 'After referral fix, three repeats; not the broad set' },
      { label: 'Backup / restore', value: '36 tables', note: 'Online SQLite backup and scratch restore; not whole-host recovery' },
    ],
    verificationNotes: [
      'Team Gate 3 results and independent Lab checks are separate evidence sets.',
      'Public evidence: https://cvia.sunstudy.app/case-study.html — metadata only; no conversations or credentials.',
      'Cost is estimated from available usage and configured prices; missing usage remains unknown.',
      'The admission cap bounds request volume, not total provider spend. The Lab temporarily shares provider quota.',
      'Known gaps: broad safety replay on the newest policy, holdout cases, off-host backup retention, and SLOs based on longer usage.',
    ],
  },
  's2g-sunstudy': {
    projectId: 's2g-sunstudy',
    projectName: 'S2G Study Together (s2gstudy.com)',
    databaseEngine: 'MariaDB 11.4 LTS (s2g_unified schema)',
    hostType: 'Oracle Cloud ARM VPS (4 OCPU / 24 GB RAM / Ubuntu 24.04)',
    auditDate: '25 December 2026',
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
|        1420 |          41338 |     47910.0 |             950 |           38 |          121 |
+-------------+----------------+-------------+-----------------+--------------+--------------+
1 row in set (0.016 sec)`,
    metricsBreakdown: [
      { label: 'Registered Learners (Clean)', value: '1,420', note: '1,424 raw; excludes test/demo/QA IDs' },
      { label: 'Rolling Activity (DAU / WAU / MAU)', value: '181 / 349 / 472', note: 'Unique clean learners in last 24h / 7d / 30d' },
      { label: 'Cohort Return (D7+ / D30+)', value: '52.2% / 38.8%', note: '434/831 returned ≥7d · 281/724 returned ≥30d' },
      { label: 'Valid Study Sessions', value: '41,338', note: 'Positive duration (> 0s) linked to clean users' },
      { label: 'Recorded Study Hours', value: '47,910.0 hrs', note: 'Accumulated server-synced study time' },
      { label: 'Cumulative Active Learners', value: '950 unique users', note: '623 multi-day · 340 active ≥7 distinct days' },
    ],
    monthlyBreakdown: [
      { month: '08/2026', sessions: 720, activeUsers: 101, hours: 766.4, avgMinutes: 63.9 },
      { month: '09/2026', sessions: 4881, activeUsers: 255, hours: 5135.6, avgMinutes: 63.1 },
      { month: '10/2026', sessions: 11128, activeUsers: 466, hours: 13049.8, avgMinutes: 70.4 },
      { month: '11/2026', sessions: 11772, activeUsers: 377, hours: 15982.6, avgMinutes: 81.5 },
      { month: '12/2026 (25 days)', sessions: 12837, activeUsers: 443, hours: 12975.6, avgMinutes: 60.6 },
    ],
    verificationNotes: [
      'Direct read-only aggregate query executed via admin socket on Oracle ARM 24GB VPS on 25 Dec 2026.',
      'All personal identifying information (PII), emails, and hashes are omitted for user privacy.',
      'Rolling activity on 25 Dec 2026: 181 DAU (last 24h), 349 WAU (last 7d), 472 MAU (last 30d); D7+ / D30+ are unbounded return rates (returned any time ≥7d or ≥30d after first session).',
      'Monthly recorded hours grew 20.8x from 766.4 hrs (Aug) to 15,982.6 hrs (Nov 2026); Dec already reached 12,837 sessions (12,975.6 hrs) across 443 active learners in 25 days.',
    ],
  },
  cogniassess: {
    projectId: 'cogniassess',
    projectName: 'CogniAssess Platform (cna.io.vn)',
    databaseEngine: 'TiDB Serverless Cloud Cluster (MySQL Protocol)',
    hostType: 'Oracle ARM VPS / Nginx + Python OpenCV YuNet/YOLOX Microservice',
    auditDate: '19 December 2026',
    terminalCommand: `SELECT 
  (SELECT COUNT(*) FROM User WHERE email NOT LIKE "demo%") AS Clean_Users,
  (SELECT COUNT(*) FROM Course WHERE isDeleted = 0) AS Retained_Exams,
  (SELECT COUNT(*) FROM Question q JOIN Course c ON c.id = q.courseId WHERE c.isDeleted = 0) AS Bank_Questions,
  (SELECT COUNT(*) FROM Course c WHERE c.isDeleted = 0 AND c.isPublished = 1 AND c.approvalStatus = 'APPROVED' AND (c.accessMode IN ('PUBLIC','PASSWORD_PROTECTED') OR c.accessMode IS NULL) AND EXISTS (SELECT 1 FROM Question q WHERE q.courseId = c.id)) AS Public_Exams,
  (SELECT COUNT(*) FROM ExamResult WHERE status = 'COMPLETED') AS Completed_Exams;`,
    terminalOutput: `+-------------+----------------+----------------+--------------+-----------------+
| Clean_Users | Retained_Exams | Bank_Questions | Public_Exams | Completed_Exams |
+-------------+----------------+----------------+--------------+-----------------+
|         105 |             56 |           1206 |           36 |              35 |
+-------------+----------------+----------------+--------------+-----------------+
1 row in set (0.011 sec)`,
    metricsBreakdown: [
      { label: 'Non-Demo Users', value: '105 accounts', note: '114 total; 9 demo-prefix QA accounts excluded' },
      { label: 'Active Retained Exams', value: '56 exams', note: 'Up from 51; soft-deleted items excluded' },
      { label: 'Curated Question Bank', value: '1,206 questions', note: 'Up from 1,200; Bloom-level tagged' },
      { label: 'Approved Public Exams', value: '36 exams', note: 'Includes sample/demo exams for walkthrough testing' },
      { label: 'Completed Exam Results', value: '35 completed', note: '53 total sessions; 35 fully finalized & scored' },
      { label: 'Dec 2026 AI Upgrades', value: 'Light RAG + Guards', note: 'Defined-pattern injection screening & citations' },
    ],
    verificationNotes: [
      'Direct read-only query executed against production TiDB cluster on 19 Dec 2026.',
      'Nine demo-prefix accounts created during automated QA tests were filtered out; the public exam directory still retains sample/demo exams for walkthrough testing.',
      'Shipped Light RAG exam authoring with verbatim source chunk citations (C1, C2…) and deterministic AI guardrails blocking direct/indirect prompt injection.',
      'Camera proctoring telemetry uses dedicated server-side YuNet face detection & YOLOX models on VPS.',
    ],
  },
  'life-of-study': {
    projectId: 'life-of-study',
    projectName: 'Life of Study (focus.sunstudy.app)',
    databaseEngine: 'Supabase PostgreSQL (isolated studybot schema, RLS enabled)',
    hostType: 'Ubuntu 24.04 x86_64 VPS · Nginx + systemd',
    auditDate: '25 December 2026',
    terminalCommand: `SELECT COUNT(*) FILTER (WHERE active = 1) AS active_members, COUNT(*) AS total_members,
  (SELECT COUNT(*) FROM studybot.segments) AS voice_segments,
  (SELECT ROUND((COALESCE(SUM("end" - start), 0) / 3600.0)::numeric, 1) FROM studybot.segments) AS total_hours,
  (SELECT COUNT(*) FROM studybot.focus_sessions) AS web_focus_sessions
FROM studybot.members;`,
    terminalOutput: ` active_members | total_members | voice_segments | total_hours | web_focus_sessions 
----------------+---------------+----------------+-------------+--------------------
            368 |           471 |           5441 |      3054.6 |                113
(1 row)`,
    metricsBreakdown: [
      { label: 'Tracked Members', value: '368 active members', note: '471 total records across 3 guilds' },
      { label: 'Voice Study Segments', value: '5,441 segments', note: 'Camera/Share-verified intervals' },
      { label: 'Recorded Study Hours', value: '3,054.6 hrs', note: 'Accumulated server-tracked time' },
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
