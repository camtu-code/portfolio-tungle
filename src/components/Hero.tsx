import Image from 'next/image';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import DownloadResumeBtn from './DownloadResumeBtn';
import { PROFILE } from '@/data/profile';

export default function Hero() {
  return (
    <section className="flex flex-col items-start gap-7 relative">
      <div className="pointer-events-none absolute inset-0 overflow-hidden -z-10">
        <div className="absolute -top-12 -left-12 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl" />
      </div>
      <div className="flex items-center gap-5">
        <div className="w-20 shrink-0 rounded-md overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-100">
          <Image
            src="/anh1.jpg"
            alt="Le Thanh Tung"
            width={192}
            height={288}
            priority
            className="block w-full h-auto brightness-[0.94] contrast-[1.03] sepia-[0.09] saturate-[1.06]"
          />
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-lg font-semibold tracking-tight">{PROFILE.name}</p>
          <p className="inline-flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
            <MapPin size={13} className="shrink-0" /> Hanoi, Vietnam · Onsite / Hybrid
          </p>
          <p className="text-xs font-medium text-emerald-700 dark:text-emerald-300">Open to Applied AI &amp; Full-Stack Engineering roles (Internship / Full-time)</p>
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl md:text-5xl font-semibold tracking-tight leading-tight">
          Applied AI &amp; Full-Stack.<br />
          <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-indigo-600 bg-clip-text text-transparent">Production agents &amp; reliable systems.</span>
        </h1>
        <p className="text-base md:text-lg text-zinc-600 dark:text-zinc-400 max-w-3xl leading-relaxed">
          I build end-to-end AI products, tool-using agents, policy guardrails and the full-stack infrastructure around them.
          AI systems &amp; full-stack lead for the four-person <strong className="text-zinc-900 dark:text-zinc-100">Carevia</strong> team (spanning agent orchestration, FastAPI services and team observability UI);
          independently extended its Gate 3 release with versioned policies, telemetry, evaluation and provider-failure recovery.
          I also founded and operate S2G Study Together (1,170 clean registered accounts &amp; 39,582+ study hours in the 10 December 2026 snapshot).
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-3 text-sm font-medium">
        <a href={PROFILE.caseStudy} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 hover:opacity-85">
          Carevia engineering case study <ArrowUpRight size={16} />
        </a>
        <a href="#projects" className="px-4 py-2.5 rounded-md border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-900">Selected work</a>
        <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-2 py-2.5 hover:text-emerald-600 dark:hover:text-emerald-400"><FaGithub size={16} /> GitHub</a>
        <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-2 py-2.5 hover:text-emerald-600 dark:hover:text-emerald-400"><FaLinkedin size={16} /> LinkedIn</a>
        <DownloadResumeBtn />
      </div>
      <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-2xl leading-relaxed border-t border-zinc-200 dark:border-zinc-800 pt-4">
        Python / FastAPI · TypeScript / Next.js / React · Node.js / Socket.IO · SQL / MariaDB · Linux / Nginx · pytest / RAGAS
      </p>
    </section>
  );
}
