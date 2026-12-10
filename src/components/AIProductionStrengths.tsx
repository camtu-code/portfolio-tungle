import SectionHeading from './SectionHeading';
import { GitBranch, Shield, Terminal, Server } from 'lucide-react';

const STRENGTHS = [
  {
    icon: GitBranch,
    title: 'Production Agentic AI & Orchestration',
    description:
      'Tool-calling Agent V2, deterministic action and emergency paths, bounded conversation history, and BM25/FTS5 retrieval. Architecture documents the actual routing and fallback behavior.',
  },
  {
    icon: Shield,
    title: 'Policy Guardrails & Deterministic Checks',
    description:
      'Versioned YAML policies, PII masking, emergency routing, tool schema validation and output screening. Independent calculators must agree before a co-pay estimate is displayed.',
  },
  {
    icon: Terminal,
    title: 'Reliability Engineering & Evaluation',
    description:
      'Request-local traces, provider attempts, latency and estimated-cost reporting. Offline regression, real-API fault injection and safety replays are reported with their separate scopes and limitations.',
  },
  {
    icon: Server,
    title: 'Full-Stack Ownership & Self-Hosted Ops',
    description:
      'Own end-to-end products from Next.js/React UI and data modeling to real-time Socket.IO timers, OpenCV proctoring, MariaDB, transactional outbox jobs, Nginx and systemd. Usage figures are dated aggregate snapshots.',
  },
];

export default function AIProductionStrengths() {
  return (
    <section id="ai-strengths" className="section-band expertise-section">
      <SectionHeading eyebrow="Applied AI & Full-Stack Systems Engineering" title="Engineering with intention." description="Applied engineering focus on reliable agentic workflows, deterministic guardrails, bounded provider usage, and self-hosted infrastructure." />
      <div className="strength-list">
        {STRENGTHS.map(item => {
          const Icon = item.icon;
          return <div key={item.title} className="strength-item"><Icon size={25} strokeWidth={1.5} aria-hidden="true" /><h3>{item.title}</h3><p>{item.description}</p></div>;
        })}
      </div>
    </section>
  );
}
