'use client';

import React from 'react';

const SKILLS = [
  { category: 'AI Systems & Applied ML', items: ['Tool-calling agents', 'RAG / BM25 / FTS5', 'Policy guardrails (YAML)', 'JSON Schema validation', 'PII masking', 'Multi-provider failover', 'OpenCV (YuNet / YOLOX)'] },
  { category: 'Testing, Eval & Observability', items: ['pytest', 'Fault injection', 'Rule-based evaluation', 'RAGAS', 'ContextVar telemetry', 'Regression reports', 'Playwright'] },
  { category: 'Full-Stack & Backend', items: ['Python', 'FastAPI', 'TypeScript', 'Next.js', 'React', 'Node.js / Express', 'Socket.IO', 'Tailwind CSS'] },
  { category: 'Data & Storage', items: ['SQL', 'PostgreSQL', 'MariaDB / MySQL', 'SQLite', 'TiDB', 'Prisma / Drizzle ORM'] },
  { category: 'Infrastructure & Ops', items: ['Linux', 'Nginx', 'systemd', 'Oracle Cloud ARM VPS', 'Online backup/restore', 'Git / GitHub Actions', 'Vercel'] },
];

export default function Skills() {
  return (
    <section id="skills" className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-semibold tracking-tight">Technical Skills</h2>
        <p className="text-zinc-500 dark:text-zinc-400">Technologies I use to build and deploy applications.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
        {SKILLS.map((skillGroup, idx) => (
          <div key={idx} className="flex flex-col gap-2">
            <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{skillGroup.category}</h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
              {skillGroup.items.join(', ')}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
