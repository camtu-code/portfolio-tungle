'use client';

import React, { useState } from 'react';
import { Terminal, ChevronDown, Database, Server, Calendar, Copy, Check } from 'lucide-react';
import { EVIDENCE_DATA, type ProjectEvidence } from '@/data/evidence';

interface EvidenceModalProps {
  projectId: string;
  projectName: string;
}

type InspectorTab = 'terminal' | 'metrics' | 'policy';

export default function EvidenceModal({ projectId, projectName }: EvidenceModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<InspectorTab>('terminal');
  const [copied, setCopied] = useState(false);

  const evidence: ProjectEvidence | undefined = EVIDENCE_DATA[projectId];
  if (!evidence) return null;

  const handleCopy = () => {
    navigator.clipboard?.writeText(`$ ${evidence.terminalCommand}\n\n${evidence.terminalOutput}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="rounded-md border border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/60 dark:bg-zinc-900/40 overflow-hidden">
      {/* Full-width touch-friendly toggle bar (Vercel / GitHub Checks inspector style) */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls={`evidence-panel-${projectId}`}
        className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left hover:bg-zinc-100/70 dark:hover:bg-zinc-800/40 transition-colors cursor-pointer"
      >
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 min-w-0">
          <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
          <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
            Evidence snapshot
          </span>
          <span className="hidden sm:inline text-zinc-300 dark:text-zinc-700">·</span>
          <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 truncate">
            {evidence.auditDate}
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-300 shrink-0">
          <span>{isOpen ? 'Hide' : 'Inspect record'}</span>
          <ChevronDown
            size={15}
            className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          />
        </span>
      </button>

      {/* Inline expandable inspector panel — zero popup, zero mobile scroll trap */}
      {isOpen && (
        <div
          id={`evidence-panel-${projectId}`}
          className="border-t border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-zinc-950/70 p-4 flex flex-col gap-4"
        >
          <p className="text-xs text-zinc-500 dark:text-zinc-400">Static, dated evidence. Opening this panel does not query a project database or rerun an evaluation.</p>
          {/* Compact infrastructure strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <div className="flex items-start gap-2 p-2.5 rounded-md bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200/70 dark:border-zinc-800/70">
              <Database size={14} className="text-zinc-400 mt-0.5 shrink-0" />
              <div className="min-w-0">
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400">Engine</div>
                <div className="font-medium text-zinc-800 dark:text-zinc-200 break-words">{evidence.databaseEngine}</div>
              </div>
            </div>
            <div className="flex items-start gap-2 p-2.5 rounded-md bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200/70 dark:border-zinc-800/70">
              <Server size={14} className="text-zinc-400 mt-0.5 shrink-0" />
              <div className="min-w-0">
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400">Environment</div>
                <div className="font-medium text-zinc-800 dark:text-zinc-200 break-words">{evidence.hostType}</div>
              </div>
            </div>
            <div className="flex items-start gap-2 p-2.5 rounded-md bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200/70 dark:border-zinc-800/70">
              <Calendar size={14} className="text-zinc-400 mt-0.5 shrink-0" />
              <div className="min-w-0">
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400">Verified Snapshot</div>
                <div className="font-medium text-zinc-800 dark:text-zinc-200">{evidence.auditDate}</div>
              </div>
            </div>
          </div>

          {/* Segmented tabs for clean mobile & desktop scanning */}
          <div className="flex items-center gap-1 p-1 rounded-md bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/70 dark:border-zinc-800 w-full sm:w-fit overflow-x-auto">
            <button
              type="button"
              onClick={() => setActiveTab('terminal')}
              className={`flex-1 sm:flex-none px-3 py-1.5 rounded text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'terminal'
                  ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-xs'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
              }`}
            >
              SQL / Log Output
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('metrics')}
              className={`flex-1 sm:flex-none px-3 py-1.5 rounded text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'metrics'
                  ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-xs'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
              }`}
            >
              {evidence.monthlyBreakdown ? 'Metrics & Growth' : 'Metric Breakdown'}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('policy')}
              className={`flex-1 sm:flex-none px-3 py-1.5 rounded text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'policy'
                  ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-xs'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
              }`}
            >
              Audit Policy
            </button>
          </div>

          {/* Tab 1: Terminal SQL / Eval Log */}
          {activeTab === 'terminal' && (
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <Terminal size={13} className="text-emerald-500" />
                  Archived evidence · {projectName}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-300 transition-colors cursor-pointer"
                >
                  {copied ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <div className="rounded-md border border-zinc-800 bg-zinc-950 p-3.5 font-mono text-[11px] leading-relaxed text-zinc-300 overflow-x-auto max-w-full">
                <pre className="text-emerald-400 whitespace-pre-wrap break-all">$ {evidence.terminalCommand}</pre>
                <pre className="text-zinc-300 whitespace-pre mt-2.5 pt-2.5 border-t border-zinc-800/80">{evidence.terminalOutput}</pre>
              </div>
            </div>
          )}

          {/* Tab 2: Detailed Metrics & Monthly Breakdown */}
          {activeTab === 'metrics' && (
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {evidence.metricsBreakdown.map((item) => (
                  <div
                    key={item.label}
                    className="p-3 rounded-md border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/40"
                  >
                    <div className="text-[11px] text-zinc-500 dark:text-zinc-400">{item.label}</div>
                    <div className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mt-0.5 tabular-nums">
                      {item.value}
                    </div>
                    {item.note && <div className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1">{item.note}</div>}
                  </div>
                ))}
              </div>

              {evidence.monthlyBreakdown && evidence.monthlyBreakdown.length > 0 && (
                <div className="flex flex-col gap-2">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Monthly Study Session Telemetry
                  </div>
                  <div className="overflow-x-auto rounded-md border border-zinc-200 dark:border-zinc-800">
                    <table className="w-full text-left text-xs min-w-[460px]">
                      <thead className="bg-zinc-100/80 dark:bg-zinc-900/80 text-zinc-600 dark:text-zinc-400">
                        <tr>
                          <th className="p-2.5 font-medium">Month</th>
                          <th className="p-2.5 font-medium">Sessions</th>
                          <th className="p-2.5 font-medium">Active Users</th>
                          <th className="p-2.5 font-medium">Focus Hours</th>
                          <th className="p-2.5 font-medium">Avg Session</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800/80">
                        {evidence.monthlyBreakdown.map((row) => (
                          <tr key={row.month} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/40">
                            <td className="p-2.5 font-medium text-zinc-900 dark:text-zinc-100">{row.month}</td>
                            <td className="p-2.5 tabular-nums text-zinc-600 dark:text-zinc-400">{row.sessions.toLocaleString()}</td>
                            <td className="p-2.5 tabular-nums text-zinc-600 dark:text-zinc-400">{row.activeUsers}</td>
                            <td className="p-2.5 tabular-nums font-semibold text-emerald-600 dark:text-emerald-400">{row.hours.toLocaleString()} hrs</td>
                            <td className="p-2.5 tabular-nums text-zinc-500 dark:text-zinc-400">{row.avgMinutes} min</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Tab 3: Verification & Data Integrity Notes */}
          {activeTab === 'policy' && (
            <div className="rounded-md border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/40 p-3.5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                Verification &amp; Data Integrity Notes
              </div>
              <ul className="list-disc pl-4 space-y-1.5 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {evidence.verificationNotes.map((note, idx) => (
                  <li key={idx}>{note}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
