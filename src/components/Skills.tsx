'use client';

import React from 'react';

const SKILLS = [
  { category: 'Backend & Languages', items: ['Python', 'FastAPI', 'TypeScript', 'Node.js / Express', 'REST APIs', 'Socket.IO', 'Webhooks'] },
  { category: 'AI Applications', items: ['Tool calling', 'RAG / BM25 / FTS5', 'JSON Schema', 'PII masking', 'Policy guardrails', 'Multi-provider integration'] },
  { category: 'Testing & Evaluation', items: ['pytest', 'Fault injection', 'Rule-based evaluation', 'RAGAS', 'Regression reports', 'Playwright'] },
  { category: 'Data', items: ['SQL', 'PostgreSQL', 'MariaDB / MySQL', 'SQLite', 'TiDB', 'Prisma / Drizzle ORM'] },
  { category: 'Infrastructure', items: ['Linux', 'Nginx', 'systemd', 'Oracle Cloud ARM VPS', 'Git / GitHub Actions', 'Vercel'] },
  { category: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS'] },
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
