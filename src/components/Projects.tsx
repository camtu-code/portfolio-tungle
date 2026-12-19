import SectionHeading from './SectionHeading';
import { ChevronDown, ExternalLink } from 'lucide-react';
import FeaturedProject from './FeaturedProject';
import { FEATURED_PROJECTS } from '@/data/featuredProjects';

export default function Projects() {
  return (
    <section id="projects">
      <SectionHeading eyebrow="Selected work" title="Real products. Real responsibility." description="Products I build, operate and improve with real usage data. All metrics are dated read-only database snapshots (QA/demo excluded) and can be verified live in technical interviews." aside={<a href="#case-studies" className="text-link">Explore the engineering insights</a>} />

      <div className="project-list">
        {FEATURED_PROJECTS.map(project => (
          <FeaturedProject key={project.id} project={project} />
        ))}

        {/* ─── PROJECT 5: Prelynx (pre.sunstudy.app) ─── */}
        <div className="additional-project">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h3 className="text-xl font-medium">Prelynx · A1–B2 English Learning Platform</h3>
            <span className="small-note">Rebuilt Dec 2026 · Guest-first Sync, Bridge Practice &amp; Transactional Rewards</span>
          </div>

          <div className="project-overview">
            <div className="flex flex-col gap-4">
              <p>
                Rebuilt from the ground up as a general English (A1–B2) workspace for Vietnamese secondary/high-school students, while preserving all <strong>2,868 legacy study items &amp; 6 plans</strong> at <code>/study</code> and keeping IELTS/SAT as a separate practice track. <strong>Solo Full-Stack Developer</strong>.
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                {[
                  'Next.js 16', 'React 19', 'Drizzle ORM', 'TiDB Serverless',
                  'Auth.js v5', 'Vercel (sin1)', 'Web Audio API', 'Tailwind CSS v4'
                ].map(tech => (
                  <span key={tech} className="small-note">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <details className="project-disclosure additional-disclosure">
                <summary><span>Engineering details &amp; production results</span><ChevronDown size={19} aria-hidden="true" /></summary>
                <ul className="list-disc pl-4 space-y-3">
                <li><strong>Learning flows &amp; Speaking/Writing/Bridge hubs:</strong> 4 guided courses (16 lessons), 20-question placement test with level consultation, 12 free A1–B2 repair stations (<code>/bridge</code>, 84 explained items), <strong>Speaking &amp; Writing practice hubs</strong> (<code>/speaking</code>, <code>/writing</code>), 5 server-gated Premium packs (20 lessons, 0 VND launch), daily check-ins, and community leaderboards (6 dimensions, opt-out privacy) + feedback/admin portal.</li>
                <li><strong>Production data &amp; transactions (19 Dec 2026 TiDB):</strong> <strong>160 registered users</strong> (157 OAuth accounts), <strong>2,874 preserved items/plans</strong> across 25 TiDB tables, 85 synced learning profiles &amp; wallets, 132 daily check-ins, 555 server activity ledger records, 355 flashcard reviews, 281 reward movements, and row-locked TiDB transactions for reward redemptions.</li>
                <li><strong>Performance &amp; verification:</strong> Migrated to Vercel Singapore (<code>sin1</code>) near TiDB <code>ap-southeast-1</code>, stabilized hydration via <code>useSyncExternalStore</code> + public cache (local warm <code>/study</code> 265–593ms → 8–14ms), anti-scrape/security headers, and <strong>75/75 unit tests passing</strong>. Writing self-checks store <code>score = null</code> and never fabricate CEFR/IELTS bands.</li>
                </ul>
              </details>
              <div className="flex flex-wrap items-center gap-4 mt-auto pt-4">
                <a href="https://pre.sunstudy.app" target="_blank" rel="noopener noreferrer" className="text-link inline-flex items-center gap-1.5">
                  Live Demo (pre.sunstudy.app) <ExternalLink size={14} />
                </a>
                <a href="https://github.com/griin-03/prelynx-portfolio" target="_blank" rel="noopener noreferrer" className="text-link inline-flex items-center gap-1.5">
                  Public source <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ─── PROJECT 3: OnlyGift.online ─── */}
        <div className="additional-project">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h3 className="text-xl font-medium">OnlyGift.online</h3>
            <span className="small-note">Niche E-commerce Platform</span>
          </div>

          <div className="project-overview">
            <div className="flex flex-col gap-4">
              <p>
                Developed a specialized e-commerce platform allowing users to customize and purchase personalized web interfaces, demonstrating business acumen and end-to-end technical execution. <strong>Fullstack Developer / Founder</strong>.
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                {['React / Vite', 'Express', 'Prisma', 'VietQR API', 'Webhooks'].map(tech => (
                  <span key={tech} className="small-note">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <details className="project-disclosure additional-disclosure">
                <summary><span>Engineering details &amp; production results</span><ChevronDown size={19} aria-hidden="true" /></summary>
                <ul className="list-disc pl-4 space-y-3">
                <li><strong>Automated Payment Integration:</strong> Successfully integrated VietQR API and Webhook system for seamless, automated order reconciliation.</li>
                <li><strong>Dynamic Routing:</strong> Serves personalized gift pages through dynamic routes without a separate deployment for each gift.</li>
                </ul>
              </details>
              <div className="flex flex-wrap items-center gap-4 mt-auto pt-4">
                <a href="https://onlygift.online/" target="_blank" rel="noopener noreferrer" className="text-link inline-flex items-center gap-1.5">
                  Live Demo <ExternalLink size={14} />
                </a>
                <a href="https://github.com/griin-03/onlygift" target="_blank" rel="noopener noreferrer" className="text-link inline-flex items-center gap-1.5">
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
