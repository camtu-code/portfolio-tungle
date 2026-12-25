# Le Thanh Tung

**AI Application & Backend Developer** · Hanoi, Vietnam
+84 329 509 223 · lethanhtung6803@gmail.com
[Portfolio](https://tungledev.id.vn) · [GitHub](https://github.com/griin-03) · [LinkedIn](https://www.linkedin.com/in/l%C3%AA-thanh-t%C3%B9ng-627956453/)

[Download the current editable CV](https://tungledev.id.vn/Le_Thanh_Tung_CV_EN_Final.docx). The owner exports the submission PDF manually.

## Profile

AI application and backend developer focused on LLM agents, RAG, policy guardrails and evaluation. Backend and infrastructure lead for a four-person Carevia team; built an independent Lab for tool-call validation, structured telemetry and provider-failure recovery. Hands-on experience deploying and operating user-facing products and backend services.

## Selected engineering projects

### Carevia · Nov 2026 – Present

Health-Insurance Assistant & Agent Reliability Lab. **Backend & Infrastructure Lead (four-person team); independent Lab extension.**

[Team product](https://vinas.sunstudy.app/) · [Engineering case study](https://cvia.sunstudy.app/case-study.html)

- Contributed backend integration and deployment to a Vietnamese health-insurance assistant. The team’s Gate 3 evaluation passed 50/50 safety cases across 150 repeated runs.
- Independently extended the release with versioned YAML policies, input/tool/output validation, metadata-only audit logs, and a dashboard for latency, estimated cost, provider attempts and fallback behavior.
- Diagnosed and fixed an OpenAI-to-Gemini failover defect involving tool-call history; verified recovery in 3/3 real-API fault-injection scenarios.
- Guarded against unconfirmed referral assumptions in estimation. Focused numeric-safety checks passed 5/5 cases across three repeats. The downloadable CV records the earlier 1,974-pass V2/supporting-service snapshot; newer regression evidence is dated separately in the case study.
- Deployed an isolated Lab with separate data, session secrets, resource limits and request budgets; verified online SQLite backup and scratch restore across 36 tables.

### S2G Study Together · 2022 – Present

**Founder & Full-Stack Developer — Independent product.** [s2gstudy.com](https://s2gstudy.com)

- Built and operate a platform with 1,420 clean registered accounts (1,424 total), 950 cumulative active participants (349 WAU / 472 MAU) and 47,910 recorded study hours (25 Dec 2026 snapshot).
- Implemented a dedicated Socket.IO service with server-anchored timers, reconnection handling and 60-second database write buffers.
- Consolidated 121 relational tables into MariaDB on an Oracle ARM VPS; maintained deployment, release rollback and operational tooling.

### Life of Study · 2025 – Present

**Full-Stack & Bot Developer — Independent project.** [focus.sunstudy.app](https://focus.sunstudy.app)

- Built a Discord bot and FastAPI/React dashboard for study tracking, KPI approvals and leaderboards, covering 368 active tracked members (471 total records) and 3,054 recorded voice-study hours (25 Dec 2026 snapshot).
- Reduced observed dashboard latency from approximately 24 seconds to 2.0–2.9 seconds by consolidating 35 sequential database queries into three queries.
- Implemented transactional outbox jobs to synchronize web approvals with Discord updates.

### CogniAssess · 2023 – Present

**Full-Stack Developer — Independent product.** [Guided demo](https://cna.io.vn/?demo=BaoVe_Cogni2026)

- Developed an assessment platform with 105 non-demo accounts, 56 retained exams and 1,206 questions (19 Dec 2026 snapshot).
- Implemented source-cited AI-assisted exam authoring, role-scoped review workflows, document imports and Python/OpenCV-based proctoring.

### Additional projects

- [Prelynx](https://pre.sunstudy.app): Rebuilt Dec 2026 A1–B2 English learning platform (Next.js 16, Drizzle, TiDB, Vercel sin1) with 164 registered users, 89 synced profiles & wallets, 2,874 preserved items/plans across 25 TiDB tables, 20-question placement test, Bridge repair stations, Speaking & Writing hubs, daily check-ins, row-locked rewards wallet, and 75 passing unit tests. [Public source](https://github.com/griin-03/prelynx-portfolio).
- [OnlyGift](https://onlygift.online): personalized web products with QR payments and webhook-based reconciliation. [Public source](https://github.com/griin-03/onlygift).

## Technical skills

- Languages: Python, TypeScript, JavaScript, SQL.
- Backend: FastAPI, Node.js, Express, REST APIs, WebSocket / Socket.IO.
- AI systems: tool calling, RAG, BM25 / FTS5 retrieval, JSON Schema validation, PII masking, multi-provider integration.
- Testing and evaluation: pytest, fault injection, rule-based evaluation, RAGAS, regression reporting.
- Data: PostgreSQL, MariaDB / MySQL, SQLite, TiDB, Prisma, Drizzle ORM.
- Infrastructure: Linux, Nginx, systemd, Oracle Cloud ARM VPS, Git, GitHub Actions.
- Frontend: React, Next.js, Tailwind CSS.

## Education and training

- **Bachelor’s Degree in Information Technology** — University of Transport and Communications (UTC), 2024 – February 2027 (expected). Final graduation-project defense pending.
- **Applied AI Training Program — Cohort 5** — VinUni & Vingroup, November 2026 – Present. [Selected coursework](https://github.com/griin-03/griin-03/blob/main/labs/README.md): guardrails, reproducible evaluation, RAG benchmarking, observability and verifier-guided synthetic-data generation.
- **College Diploma in Information Technology** — Vietnam Polytechnic College, 2021 – 2024. Graduated with Distinction.
- **Pedagogical Certificate — Vocational Teaching Qualification** — Hanoi College for Electro-Mechanics, 2024 – 2025.

Product usage figures reflect snapshots from 6 December 2026. Evaluation results refer to their stated scopes and dates.
