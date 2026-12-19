import SectionHeading from './SectionHeading';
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
    description: 'Rebuilt in Dec 2026 as an A1–B2 English learning platform (Next.js 16, Drizzle, TiDB, Vercel sin1) with 160 registered users, 85 synced learning profiles & wallets, 2,874 preserved items/plans across 25 TiDB tables, 20-question placement test, 12 Bridge repair stations, Speaking & Writing practice hubs, daily check-ins, row-locked rewards wallet, feedback/admin portal, and 75 passing unit tests.'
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

const EDUCATION = [
  { year: 'Nov 2026 – Present', title: 'Applied AI Training Program (3 Months)', company: 'VinUni & Vingroup (Cohort 5)', description: 'Applied AI engineering training with the four-person Carevia team (P-033): agent workflows, validation, evaluation and deployment.', coursework: true },
  { year: '2024 – Feb 2027 (expected)', title: 'Bachelor’s Degree in Information Technology', company: 'University of Transport and Communications (UTC)', description: 'Bachelor’s degree in progress. Final graduation-project defense pending; expected graduation February 2027.' },
  { year: '2024 – 2025', title: 'Pedagogical Certificate', company: 'Hanoi College for Electro-Mechanics', description: 'Completed formal pedagogical training, combining technical engineering with instructional design, clear communication, and mentoring.' },
  { year: '2021 – 2024', title: 'Information Technology', company: 'Vietnam Polytechnic College', description: 'Graduated with Distinction. Built strong foundations in programming, databases, and full-stack web development.' },
];

export default function Experience() {
  return (
    <section id="experience">
      <SectionHeading eyebrow="Experience & Education" title="Learning by building. Growing by doing." description="Team contribution and independent product work; roles are identified below." />
      <div className="experience-list">
        {TIMELINE.map(item => <div className="timeline-row" key={item.company}><span className="timeline-date">{item.year}</span><div className="timeline-content"><h3>{item.title}</h3><p className="timeline-company">{item.company}</p><p>{item.description}</p></div></div>)}
      </div>
      <p className="small-note mt-4">Usage metrics as of <time dateTime={PROJECT_SNAPSHOT.date}>{PROJECT_SNAPSHOT.label}</time>; Lab checks are dated separately.</p>
      <div className="education-block">
        <h2>Education &amp; Training</h2>
        {EDUCATION.map(item => <div className="timeline-row" key={item.title}><span className="timeline-date">{item.year}</span><div className="timeline-content"><h3>{item.title}</h3><p className="timeline-company">{item.company}</p><p>{item.description}</p>{item.coursework && <a href={PROFILE.coursework} target="_blank" rel="noopener noreferrer" className="text-link mt-3 inline-block">Selected coursework: guardrails, evaluation, RAG &amp; observability</a>}</div></div>)}
      </div>
    </section>
  );
}
