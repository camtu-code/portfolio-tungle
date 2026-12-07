import React from 'react';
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
    <section id="ai-strengths" className="flex flex-col gap-6 scroll-mt-24">
      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          Applied AI &amp; Full-Stack Systems Engineering
        </span>
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
          Engineering focus
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-2xl">
          Applied engineering focus on reliable agentic workflows, deterministic guardrails, bounded provider usage, and self-hosted infrastructure.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {STRENGTHS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex flex-col gap-2.5 rounded-md border border-zinc-200/80 dark:border-zinc-800/80 bg-white/50 dark:bg-zinc-900/30 p-5 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
            >
              <div className="flex items-center gap-2">
                <Icon size={15} className="text-zinc-500 dark:text-zinc-400 shrink-0" />
                <h3 className="text-sm sm:text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  {item.title}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
