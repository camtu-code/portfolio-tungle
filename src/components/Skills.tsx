import SectionHeading from './SectionHeading';

const SKILLS = [
  { category: 'AI Systems & Applied ML', items: ['Tool-calling agents', 'RAG / BM25 / FTS5', 'Policy guardrails (YAML)', 'JSON Schema validation', 'PII masking', 'Multi-provider failover', 'OpenCV (YuNet / YOLOX)'] },
  { category: 'Testing, Eval & Observability', items: ['pytest', 'Fault injection', 'Rule-based evaluation', 'RAGAS', 'ContextVar telemetry', 'Regression reports', 'Playwright'] },
  { category: 'Full-Stack & Backend', items: ['Python', 'FastAPI', 'TypeScript', 'Next.js', 'React', 'Node.js / Express', 'Socket.IO', 'Tailwind CSS'] },
  { category: 'Data & Storage', items: ['SQL', 'PostgreSQL', 'MariaDB / MySQL', 'SQLite', 'TiDB', 'Prisma / Drizzle ORM'] },
  { category: 'Infrastructure & Ops', items: ['Linux', 'Nginx', 'systemd', 'Oracle Cloud ARM VPS', 'Online backup/restore', 'Git / GitHub Actions', 'Vercel'] },
];

export default function Skills() {
  return (
    <section id="skills" className="skills-layout">
      <SectionHeading eyebrow="The toolkit" title="The right tools for the problem." description="Technologies I use to build and deploy applications." />
      <div className="skills-list">
        {SKILLS.map(group => <div className="skill-row" key={group.category}><h3>{group.category}</h3><p>{group.items.join(' · ')}</p></div>)}
      </div>
    </section>
  );
}
