import { ChevronDown, ExternalLink, LockKeyhole } from 'lucide-react';
import { PROJECT_SNAPSHOT } from '@/data/featuredProjects';
import type { FeaturedProjectData } from '@/data/featuredProjects';
import EvidenceModal from './EvidenceModal';
import ProjectMediaShowcase from './ProjectMediaShowcase';

const PROJECT_STYLES: Record<string, { tone: string; mark: string }> = {
  'carevia-ai': { tone: 'violet', mark: 'Carevia' },
  's2g-sunstudy': { tone: 'teal', mark: 'S2G' },
  'cogniassess': { tone: 'warm', mark: 'CogniAssess' },
  'life-of-study': { tone: 'teal', mark: 'Life of Study' },
};

export default function FeaturedProject({ project }: { project: FeaturedProjectData }) {
  const snapshot = project.snapshot ?? PROJECT_SNAPSHOT;
  const style = PROJECT_STYLES[project.id];
  return (
    <article id={project.id} aria-labelledby={`${project.id}-title`} className="project" data-tone={style?.tone}>
      <div className="project-header">
        <div><p className="project-category">{project.category}</p><h3 id={`${project.id}-title`}>{project.name}</h3><p className="project-role">{project.role}</p></div>
        <span className="project-mark" aria-hidden="true">{style?.mark}</span>
      </div>
      <div className="project-overview">
        <div>
          <p className="project-summary">{project.summary}</p>
          <ul className="tech-list" aria-label="Technologies">{project.tech.map(tech => <li key={tech}>{tech}</li>)}</ul>
          <div className="project-links">{project.links.map(link => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}<ExternalLink size={14} aria-hidden="true" /></a>)}</div>
          {project.id !== 'carevia-ai' && <p className="small-note mt-3 inline-flex items-center gap-1.5"><LockKeyhole size={13} aria-hidden="true" />Private source for active production &amp; proprietary operations. Available upon request during a technical interview.</p>}
        </div>
        <div>
          <p className="eyebrow mb-3" style={{ color: 'var(--project-accent)' }}>{project.metricsTitle}</p>
          <dl className="project-metrics" aria-label={project.metricsTitle}>{project.metrics.map(metric => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>)}</dl>
          <p className="project-snapshot">Snapshot · <time dateTime={snapshot.date}>{snapshot.label}</time></p>
          {project.id === 'carevia-ai' && <p className="small-note mt-2">Checks have separate scopes. A fresh broad safety replay remains pending; see engineering details for limitations.</p>}
        </div>
      </div>
      <details className="project-disclosure">
        <summary><span>Engineering details, product demo &amp; evidence</span><ChevronDown size={19} aria-hidden="true" /></summary>
        <div className="project-detail-content">
          <div><p className="eyebrow">{project.metricsTitle}</p><p className="small-note mt-2">{project.metricsNote}</p></div>
          {project.secondaryMetrics && <p className="small-note project-detail-note"><strong>System detail: </strong>{project.secondaryMetrics}</p>}
          {project.media && project.media.length > 0 && <ProjectMediaShowcase items={project.media} projectName={project.name} />}
          <ul className="project-highlights">{project.highlights.map(highlight => <li key={highlight.title}><strong>{highlight.title}</strong>{highlight.description}</li>)}</ul>
          {project.inDevelopment && <div className="project-detail-note"><p className="eyebrow">In development</p><p className="small-note mt-2">{project.inDevelopment}</p></div>}
          <EvidenceModal projectId={project.id} projectName={project.name} />
        </div>
      </details>
    </article>
  );
}
