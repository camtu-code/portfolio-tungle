import SectionHeading from './SectionHeading';

const GROWTH_STATS = [
  {
    label: 'User Growth (Aug → Dec 2026)',
    value: '116 → 1,270',
    sub: '10.9x clean registered users across 4+ months',
  },
  {
    label: 'Activation Rate (S2G Study Together)',
    value: '66.5%',
    sub: '845 / 1,270 completed ≥1 study session',
  },
  {
    label: 'Multi-Day Returning Learners',
    value: '554 users',
    sub: '326 learners active on ≥7 distinct days',
  },
  {
    label: 'Monthly Study Hours (Aug → Nov)',
    value: '766 → 15,982h',
    sub: '20.8x growth; avg session 63.9 → 81.5 min',
  },
];

const JOURNEY_STEPS = [
  {
    period: '2021–2024 · Foundation',
    title: 'From IT College (Distinction) to Real Problems',
    description:
      'Graduated with Distinction in IT at Vietnam Polytechnic College (2021–2024), then continued to University of Transport and Communications (UTC, expected Feb 2027) while completing a Pedagogical Certificate (2024–2025). Started shipping real products instead of stopping at class demos.',
  },
  {
    period: '2024–2025 · Shipping & Iterating',
    title: 'Learning Operations the Hard Way',
    description:
      'Built CogniAssess (105 non-demo accounts, 1,206 questions, Light RAG + AI guardrails), OnlyGift.online, and Life of Study (366 active Discord members, 2,973+ voice hours). Real users exposed real bottlenecks—like cutting 35 sequential Supabase reads down to 3 queries and moving webcam proctoring to Python/OpenCV on VPS.',
  },
  {
    period: '2026–01/2027 · Scale & VinUni AI',
    title: '10.9x Community Growth & VinUni AI Gate 3',
    description:
      'S2G Study Together (s2g.io.vn) grew from 116 clean users in August 2026 to 1,270 by December (44,913+ recorded hours), pushing me to consolidate 116 tables onto local MariaDB on a 24 GB Oracle ARM VPS. Simultaneously led AI systems & full-stack work in a 4-engineer team for Carevia (VinUni AI P-033), shipping Gate 3 and an independent Reliability Lab.',
  },
];

export default function StorySection() {
  return (
    <section id="story" className="section-band story-section">
      <SectionHeading eyebrow="About & Growth Story" title="A builder, shaped by real problems." description="From IT student to shipping and operating live products. How self-taught iteration, real user feedback, and production failures shaped the way I build software." />
      <div className="journey-list">
        {JOURNEY_STEPS.map(step => <div className="journey-item" key={step.period}><span>{step.period}</span><h3>{step.title}</h3><p>{step.description}</p></div>)}
      </div>
      <div className="growth-proof">
        <div className="growth-proof-header"><span className="eyebrow">Measured Growth &amp; Retention · S2G Production</span><span className="small-note">MariaDB Audit · <time dateTime="2026-12-19">19 Dec 2026</time></span></div>
        <dl>{GROWTH_STATS.map(stat => <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd><span>{stat.sub}</span></div>)}</dl>
        <p className="small-note">All growth and retention figures are queried directly from <code>s2g_unified</code> MariaDB (excluding test/demo/QA accounts). Activation measures registered accounts that completed ≥1 positive-duration session; multi-day retention counts distinct active calendar days.</p>
      </div>
    </section>
  );
}
