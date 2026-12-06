'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight, Mail, Sparkles, MapPin } from 'lucide-react';
import DownloadResumeBtn from './DownloadResumeBtn';

export default function Hero() {
  return (
    <section className="flex flex-col items-start gap-8 relative">
      {/* Decorative ambient background blur */}
      <div className="absolute -top-16 -left-16 w-72 h-72 bg-emerald-500/10 dark:bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -right-16 w-80 h-80 bg-indigo-500/10 dark:bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

      {/* Profile Identity Row (Circular cropped portrait + availability & location) */}
      <div className="flex flex-wrap items-center gap-4 relative z-10">
        <div className="relative shrink-0">
          <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full overflow-hidden ring-2 ring-zinc-200 dark:ring-zinc-800 ring-offset-2 ring-offset-white dark:ring-offset-zinc-950 bg-zinc-100 shadow-sm">
            <Image
              src="/anh1.jpg"
              alt="Le Thanh Tung - Full-Stack AI Engineer"
              width={144}
              height={144}
              priority
              className="w-full h-full object-cover object-[50%_20%] scale-115"
            />
          </div>
          <span
            title="Available for AI Engineering roles"
            className="absolute bottom-0.5 right-0.5 flex h-3.5 w-3.5"
          >
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 ring-2 ring-white dark:ring-zinc-950"></span>
          </span>
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-base sm:text-lg font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight">
              Le Thanh Tung
            </span>
            <span className="text-xs text-zinc-400 dark:text-zinc-600">·</span>
            <span className="inline-flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400">
              <MapPin size={12} className="text-emerald-500 shrink-0" />
              Based in Hanoi, Vietnam · Open to Onsite / Hybrid
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-xs font-medium">
              <span>Available for Applied AI &amp; Full-Stack roles (Internship / Full-time)</span>
            </div>
            <a 
              href="https://s2g.io.vn" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-700 dark:text-blue-300 text-xs font-medium hover:bg-blue-500/15 transition-colors"
            >
              <Sparkles size={12} className="text-blue-500" />
              <span>Admin &amp; Creator of S2G (1,147+ users)</span>
            </a>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 relative z-10">
        <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 leading-tight">
          Full-Stack AI Engineer{' '}
          <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-indigo-600 bg-clip-text text-transparent">
            | Production Agentic Systems &amp; Reliable AI Infrastructure
          </span>
        </h1>
        <p className="text-lg md:text-xl text-zinc-500 dark:text-zinc-400 max-w-3xl leading-relaxed">
          Lead Backend &amp; Infrastructure for <strong className="font-semibold text-zinc-900 dark:text-zinc-100">Carevia</strong> (Gate 3 Production-Ready Medical AI Agent: 50/50 safety guardrails, 1,780+ tests, 0/212 prod errors) and Builder of <strong className="font-semibold text-zinc-900 dark:text-zinc-100">S2G Study Together</strong> (1,147+ users, 37,793+ study hours).
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 mt-2 relative z-10">
        <a 
          href="#projects" 
          className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-900 dark:bg-zinc-100 text-zinc-50 dark:text-zinc-900 font-medium text-sm rounded-full hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-md hover:shadow-lg"
        >
          Explore Work <ArrowRight size={16} />
        </a>
        <a 
          href="#contact" 
          className="inline-flex items-center gap-2 px-6 py-3 border border-zinc-300 dark:border-zinc-700 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm text-zinc-900 dark:text-zinc-100 font-medium text-sm rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          Get In Touch <Mail size={16} />
        </a>
        <a 
          href="https://github.com/camtu-code" 
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-3 border border-zinc-300 dark:border-zinc-700 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm text-zinc-700 dark:text-zinc-200 font-medium text-sm rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
          </svg> GitHub
        </a>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 mt-6 pt-6 border-t-2 border-zinc-200 dark:border-zinc-800 w-full text-sm text-zinc-500 dark:text-zinc-400">
        <div className="flex items-center gap-2">
           <strong className="text-zinc-900 dark:text-zinc-100 font-semibold text-base">3+</strong>
           <span>Years Shipping</span>
        </div>
        <div className="h-4 w-px bg-zinc-200 dark:bg-zinc-800"></div>
        <div className="flex items-center gap-2">
           <strong className="text-zinc-900 dark:text-zinc-100 font-semibold text-base">1,780+</strong>
           <span>AI Agent Tests</span>
        </div>
        <div className="h-4 w-px bg-zinc-200 dark:bg-zinc-800"></div>
        <div className="flex items-center gap-2">
           <strong className="text-zinc-900 dark:text-zinc-100 font-semibold text-base">1,147+</strong>
           <span>Real Users (S2G)</span>
        </div>
        <div className="h-4 w-px bg-zinc-200 dark:bg-zinc-800"></div>
        <div className="flex items-center gap-2">
           <DownloadResumeBtn />
        </div>
      </div>
    </section>
  );
}
