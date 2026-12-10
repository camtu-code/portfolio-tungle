import SectionHeading from './SectionHeading';

const PRINCIPLES = [
  {
    title: 'Pedagogy Meets Engineering',
    description: 'Combining an educational background with strong engineering skills to build EdTech products that genuinely improve how people learn, rather than just writing code.'
  },
  {
    title: 'User-Centric Gamification & Data',
    description: 'I design study goals, streaks, team challenges and rewards around the habits learners want to build, then use recorded telemetry and database audits to guide iterative improvements.'
  },
  {
    title: 'Operational Resilience & Team Readiness',
    description: 'I build for real-world failures: interrupted timers, state desync and reconnection recovery and release rollback procedures. Ready to bring this production mindset and rigorous accountability into enterprise engineering teams.'
  }
];

export default function Philosophy() {
  return (
    <section id="philosophy">
      <SectionHeading eyebrow="Working principles" title="Good software starts with people." description="My approach to building software and products." />
      <div className="principle-list">{PRINCIPLES.map(item => <div key={item.title} className="principle"><h3>{item.title}</h3><p>{item.description}</p></div>)}</div>
    </section>
  );
}
