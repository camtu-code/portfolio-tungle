import Link from 'next/link';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { CASE_STUDIES } from '@/data/caseStudies';
import SectionHeading from './SectionHeading';

export default function CaseStudiesSection() {
  return (
    <section id="case-studies">
      <SectionHeading eyebrow="Engineering Insights & Case Studies" title="Behind the build." description="Technical deep dives and architecture trade-offs. Root causes, engineering decisions, trade-offs, and measured results from operating live production systems." />
      <div className="case-list">
        {CASE_STUDIES.map(item => (
          <details key={item.slug} id={`case-${item.slug}`} className="case-study">
            <summary className="case-summary">
              <span className="case-meta">
                <time dateTime={item.date}>
                  {new Date(`${item.date}T00:00:00Z`).toLocaleDateString('en-GB', {
                    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
                  })}
                </time>
                <span>{item.readTime}</span>
              </span>
              <span className="case-intro">
                <span className="case-title" role="heading" aria-level={3}>{item.title}</span>
                <span className="case-excerpt">{item.excerpt}</span>
                <span className="case-tags">{item.tags.slice(0, 3).join(' / ')}</span>
                <span className="case-read">
                  <span className="case-read-open">Read architecture breakdown</span>
                  <span className="case-read-close">Collapse breakdown</span>
                </span>
              </span>
              <span className="case-toggle-icon" aria-hidden="true">
                <Plus className="case-read-open" size={22} strokeWidth={1.5} />
                <Minus className="case-read-close" size={22} strokeWidth={1.5} />
              </span>
            </summary>
            <div className="case-content">
              <div className="case-content-intro">
                <h4>Summary</h4>
                <p>{item.summary}</p>
                {item.evidenceUrl && (
                  <a className="text-link mt-3 inline-block" href={item.evidenceUrl} target="_blank" rel="noopener noreferrer">
                    Open public case study &amp; evidence
                  </a>
                )}
              </div>
              <div className="case-architecture">
                <div><h4>Root cause</h4><p>{item.architecture.problem}</p></div>
                <div><h4>Technical decision</h4><p>{item.architecture.decision}</p></div>
                <div><h4>Engineering trade-off</h4><p>{item.architecture.tradeOff}</p></div>
                <div><h4>Measured result</h4><p>{item.architecture.result}</p></div>
              </div>
              <div>
                <h4>Key engineering takeaways</h4>
                <ul className="case-takeaways">
                  {item.keyTakeaways.map(note => <li key={note}>{note}</li>)}
                </ul>
              </div>
              <div className="case-related-topics">
                <h4>Related topics</h4>
                <p>{item.searchKeywords.join(' · ')}</p>
                <p className="case-tags mt-3">{item.tags.join(' / ')}</p>
              </div>
            </div>
          </details>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm">
        <span className="small-note">45 Vietnamese engineering notes on AI agents, VPS/Docker, RAG &amp; production lessons.</span>
        <Link href="/blog" className="text-link inline-flex items-center gap-1">
          Browse engineering blog <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
