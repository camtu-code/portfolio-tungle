import React from 'react';
import { Bot, ShieldCheck, Activity, Server } from 'lucide-react';

const STRENGTHS = [
  {
    icon: Bot,
    title: 'Production Agentic AI & Orchestration',
    description:
      'Tool-calling Agent V2, <150ms Fast-Path routing for frequent queries, multi-turn context retention (88/90), and BM25/FTS5 grounded RAG.',
  },
  {
    icon: ShieldCheck,
    title: 'Safety Guardrails & Zero-Hallucination',
    description:
      '100% pass (50/50 cases, 150/150 runs) on medical safety guardrails (emergency detection, PII masking, red-team blocking) plus Dual-Oracle deterministic math and zero-latency prompt-injection shields.',
  },
  {
    icon: Activity,
    title: 'Reliability Engineering & Evaluation',
    description:
      'Multi-provider LLM fallback (OpenAI gpt-6-luna → Mistral Small → Gemini 3 Flash → Cohere), 1,780+ pytest tests, RAGAS evaluation, and 0/212 production errors over 14 days (~37.5₫/turn).',
  },
  {
    icon: Server,
    title: 'Scale & End-to-End Ownership',
    description:
      'High-concurrency WebSocket + MariaDB VPS infrastructure (S2G: 1,147+ users, 37,793+ hrs) with full ownership from architecture → deployment → real-user pilot & iteration.',
  },
];

export default function AIProductionStrengths() {
  return (
    <section id="ai-strengths" className="flex flex-col gap-6 scroll-mt-24">
      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          Enterprise &amp; Automotive AI Production
        </span>
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
          Core Production AI Strengths
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-2xl">
          Applied engineering focus on reliable agentic workflows, deterministic guardrails, cost-controlled inference, and self-hosted infrastructure.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {STRENGTHS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex flex-col gap-2.5 rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white/50 dark:bg-zinc-900/30 p-5 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <Icon size={18} />
                </div>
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
