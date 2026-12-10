import React from 'react';
import { ExternalLink } from 'lucide-react';
import FeaturedProject from './FeaturedProject';
import { FEATURED_PROJECTS } from '@/data/featuredProjects';

export default function Projects() {
  return (
    <section id="projects" className="flex flex-col gap-12">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-semibold tracking-tight">Selected Work</h2>
        <p className="text-zinc-500 dark:text-zinc-400">Products I build, operate and improve with real usage data.</p>
      </div>

      <div className="flex flex-col gap-16">
        {FEATURED_PROJECTS.map(project => (
          <FeaturedProject key={project.id} project={project} />
        ))}

        {/* ─── PROJECT 5: Prelynx (pre.sunstudy.app) ─── */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b-2 border-zinc-300 dark:border-zinc-700 pb-4">
            <h3 className="text-xl font-medium text-zinc-900 dark:text-zinc-100">Prelynx · A1–B2 English Learning Platform</h3>
            <span className="text-sm text-zinc-500 dark:text-zinc-400">Rebuilt Dec 2026 · Guest-first Sync, Bridge Practice &amp; Transactional Rewards</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div className="flex flex-col gap-4 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              <p>
                Rebuilt from the ground up as a general English (A1–B2) workspace for Vietnamese secondary/high-school students, while preserving all <strong>2,868 legacy study items &amp; 6 plans</strong> at <code>/study</code> and keeping IELTS/SAT as a separate practice track. <strong>Solo Full-Stack Developer</strong>.
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                {[
                  'Next.js 16', 'React 19', 'Drizzle ORM', 'TiDB Serverless',
                  'Auth.js v5', 'Vercel (sin1)', 'Web Audio API', 'Tailwind CSS v4'
                ].map(tech => (
                  <span key={tech} className="px-2.5 py-1 bg-zinc-100 dark:bg-zinc-800/50 text-zinc-600 dark:text-zinc-300 rounded text-xs font-medium border border-zinc-200 dark:border-zinc-700/50">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              <ul className="list-disc pl-4 space-y-2 marker:text-zinc-400 dark:marker:text-zinc-600">
                <li><strong>Learning flows &amp; Speaking/Bridge hubs:</strong> 4 guided courses (16 lessons), 12 free A1–B2 repair stations (<code>/bridge</code>, 84 explained items), <strong>Speaking practice hub &amp; assessment API</strong> (<code>/speaking</code>), 5 server-gated Premium packs (20 lessons, 0 VND launch), daily check-ins, and community leaderboards (6 dimensions, opt-out privacy) + feedback/admin portal.</li>
                <li><strong>Production data &amp; transactions (10 Dec 2026 TiDB):</strong> <strong>106 registered users</strong> (103 OAuth accounts), <strong>2,874 preserved items/plans</strong> across 25 TiDB tables, 340 server activity ledger records, 325 flashcard reviews, 31 synced learning profiles &amp; wallets, and row-locked TiDB transactions for reward redemptions.</li>
                <li><strong>Performance &amp; verification:</strong> Migrated to Vercel Singapore (<code>sin1</code>) near TiDB <code>ap-southeast-1</code>, stabilized hydration via <code>useSyncExternalStore</code> + public cache (local warm <code>/study</code> 265–593ms → 8–14ms), anti-scrape/security headers, and <strong>67/67 unit tests passing</strong>. Writing self-checks store <code>score = null</code> and never fabricate CEFR/IELTS bands.</li>
              </ul>
              <div className="flex items-center gap-4 mt-auto pt-4">
                <a href="https://pre.sunstudy.app" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-zinc-900 dark:text-zinc-100 hover:underline underline-offset-4">
                  Live Demo (pre.sunstudy.app) <ExternalLink size={14} />
                </a>
                <a href="https://github.com/griin-03/prelynx-portfolio" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:underline">
                  Public source <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ─── PROJECT 3: OnlyGift.online ─── */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b-2 border-zinc-300 dark:border-zinc-700 pb-4">
            <h3 className="text-xl font-medium text-zinc-900 dark:text-zinc-100">OnlyGift.online</h3>
            <span className="text-sm text-zinc-500 dark:text-zinc-400">Niche E-commerce Platform</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div className="flex flex-col gap-4 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              <p>
                Developed a specialized e-commerce platform allowing users to customize and purchase personalized web interfaces, demonstrating business acumen and end-to-end technical execution. <strong>Fullstack Developer / Founder</strong>.
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                {['React / Vite', 'Express', 'Prisma', 'VietQR API', 'Webhooks'].map(tech => (
                  <span key={tech} className="px-2.5 py-1 bg-zinc-100 dark:bg-zinc-800/50 text-zinc-600 dark:text-zinc-300 rounded text-xs font-medium border border-zinc-200 dark:border-zinc-700/50">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              <ul className="list-disc pl-4 space-y-2 marker:text-zinc-400 dark:marker:text-zinc-600">
                <li><strong>Automated Payment Integration:</strong> Successfully integrated VietQR API and Webhook system for seamless, automated order reconciliation.</li>
                <li><strong>Dynamic Routing:</strong> Serves personalized gift pages through dynamic routes without a separate deployment for each gift.</li>
              </ul>
              <div className="flex items-center gap-4 mt-auto pt-4">
                <a href="https://onlygift.online/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-zinc-900 dark:text-zinc-100 hover:underline underline-offset-4">
                  Live Demo <ExternalLink size={14} />
                </a>
                <a href="https://github.com/griin-03/onlygift" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:underline">
                  Public source <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
