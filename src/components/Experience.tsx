import React from 'react';
import { PROFILE } from '@/data/profile';
import { COGNIASSESS, S2G, LIFE_OF_STUDY, CAREVIA, PROJECT_SNAPSHOT } from '@/data/featuredProjects';

const TIMELINE = [
  {
    year: '2026 - Present',
    title: 'AI Systems & Full-Stack Lead · Reliability Lab Creator',
    company: 'Carevia · Team product & independent Lab',
    description: CAREVIA.experienceDescription
  },
  {
    year: '2025 - Present',
    title: 'Fullstack & Bot Developer',
    company: 'Life of Study (focus.sunstudy.app)',
    description: LIFE_OF_STUDY.experienceDescription
  },
  {
    year: '2024 - Present',
    title: 'Full-Stack Developer — Independent project',
    company: 'Prelynx (pre.sunstudy.app)',
    description: 'Rebuilt in Dec 2026 as an A1–B2 English learning platform (Next.js 16, Drizzle, TiDB, Vercel sin1) preserving 2,868 legacy items. Built guest-first optimistic-revision sync, 12 Bridge repair stations, row-locked rewards wallet, opt-in leaderboards, and 50 passing unit tests; writing self-checks store score = null without fabricating exam bands.'
  },
  {
    year: '2024 - Present',
    title: 'Fullstack Developer / Founder',
    company: 'OnlyGift.online',
    description: 'Architected an automated e-commerce platform integrating VietQR and Casso Webhooks for automated order reconciliation.'
  },
  {
    year: '2023 - Present',
    title: 'Solo Fullstack Developer',
    company: COGNIASSESS.name,
    description: COGNIASSESS.experienceDescription
  },
  {
    year: '2022 - Present',
    title: 'Fullstack Developer & Product Owner',
    company: S2G.name,
    description: S2G.experienceDescription
  }
];

export default function Experience() {
  return (
    <section id="experience" className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-semibold tracking-tight">Experience</h2>
        <p className="text-zinc-500 dark:text-zinc-400">Team contribution and independent product work; roles are identified below.</p>
      </div>

      <div className="flex flex-col gap-8">
        {TIMELINE.map((item, idx) => (
          <div key={idx} className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-8 group">
            <span className="text-sm text-zinc-400 dark:text-zinc-500 min-w-[120px] pt-1">
              {item.year}
            </span>
            <div className="flex flex-col gap-2">
              <h3 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
                {item.title} <span className="text-zinc-400 dark:text-zinc-500 font-normal">· {item.company}</span>
              </h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-xl">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs text-zinc-500 dark:text-zinc-400">Usage metrics as of <time dateTime={PROJECT_SNAPSHOT.date}>{PROJECT_SNAPSHOT.label}</time>; Lab checks are dated separately.</p>

      <div className="flex flex-col gap-8 mt-8 pt-8 border-t-2 border-zinc-300 dark:border-zinc-700">
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-semibold tracking-tight">Education &amp; Training</h2>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-8 group">
          <span className="text-sm text-zinc-400 dark:text-zinc-500 min-w-[140px] pt-1">
            Nov 2026 – Present
          </span>
          <div className="flex flex-col gap-1.5">
            <h3 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
              Applied AI Training Program (3 Months) <span className="text-zinc-400 dark:text-zinc-500 font-normal">· VinUni &amp; Vingroup (Cohort 5)</span>
            </h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-xl">
              Applied AI engineering training with the four-person Carevia team (P-033): agent workflows, validation, evaluation and deployment.
            </p>
            <a href={PROFILE.coursework} target="_blank" rel="noopener noreferrer" className="text-sm text-emerald-700 dark:text-emerald-400 hover:underline">Selected coursework: guardrails, evaluation, RAG &amp; observability ↗</a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-8 group">
          <span className="text-sm text-zinc-400 dark:text-zinc-500 min-w-[140px] pt-1">
            2024 – Feb 2027 (expected)
          </span>
          <div className="flex flex-col gap-1.5">
            <h3 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
              Bachelor’s Degree in Information Technology <span className="text-zinc-400 dark:text-zinc-500 font-normal">· University of Transport and Communications (UTC)</span>
            </h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-xl">
              Bachelor’s degree in progress. Final graduation-project defense pending; expected graduation February 2027.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-8 group">
          <span className="text-sm text-zinc-400 dark:text-zinc-500 min-w-[140px] pt-1">
            2024 – 2025
          </span>
          <div className="flex flex-col gap-1.5">
            <h3 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
              Pedagogical Certificate <span className="text-zinc-400 dark:text-zinc-500 font-normal">· Hanoi College for Electro-Mechanics</span>
            </h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-xl">
              Completed formal pedagogical training, combining technical engineering with instructional design, clear communication, and mentoring.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-8 group">
          <span className="text-sm text-zinc-400 dark:text-zinc-500 min-w-[140px] pt-1">
            2021 – 2024
          </span>
          <div className="flex flex-col gap-1.5">
            <h3 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
              Information Technology <span className="text-zinc-400 dark:text-zinc-500 font-normal">· Vietnam Polytechnic College</span>
            </h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-xl">
              Graduated with Distinction. Built strong foundations in programming, databases, and full-stack web development.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
