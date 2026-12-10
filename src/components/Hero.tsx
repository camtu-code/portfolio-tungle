import Image from 'next/image';
import { MapPin } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import DownloadResumeBtn from './DownloadResumeBtn';
import { PROFILE } from '@/data/profile';
import { PROJECT_METRICS, PROJECT_SNAPSHOT } from '@/data/featuredProjects';

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-main">
        <div className="hero-copy">
          <p className="availability"><span aria-hidden="true" />Open to Applied AI &amp; Full-Stack roles</p>
          <p className="hero-intro">Hi, I’m {PROFILE.name}.</p>
          <h1 id="hero-title">Applied AI.<br />Full-stack craft.<br /><span>Built for real life.</span></h1>
          <p className="hero-description">I turn complex AI workflows into reliable, usable products — from tool-using agents and guardrails to the systems that keep them running.</p>
          <div className="hero-actions">
            <a href="#projects" className="button button-primary">Explore my work</a>
            <DownloadResumeBtn />
          </div>
          <div className="hero-socials">
            <span><MapPin size={15} aria-hidden="true" />Hanoi, Vietnam</span>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer"><FaGithub size={17} aria-hidden="true" />GitHub</a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer"><FaLinkedin size={17} aria-hidden="true" />LinkedIn</a>
          </div>
          <details className="profile-detail">
            <summary>More about my work &amp; availability</summary>
            <p>I build end-to-end AI products, tool-using agents, policy guardrails and the full-stack infrastructure around them. AI systems &amp; full-stack lead for the four-person <strong>Carevia</strong> team (spanning agent orchestration, FastAPI services and team observability UI); independently extended its Gate 3 release with versioned policies, telemetry, evaluation and provider-failure recovery. I also founded and operate S2G Study Together (1,170 clean registered accounts &amp; 39,582+ study hours in the 10 December 2026 snapshot).</p>
            <p>Open to Applied AI &amp; Full-Stack Engineering roles (Internship / Full-time). Based in Hanoi, Vietnam · Onsite / Hybrid.</p>
            <p>Python / FastAPI · TypeScript / Next.js / React · Node.js / Socket.IO · SQL / MariaDB · Linux / Nginx · pytest / RAGAS</p>
            <a href={PROFILE.caseStudy} target="_blank" rel="noopener noreferrer" className="text-link mt-3 inline-block">Carevia engineering case study</a>
          </details>
        </div>
        <div className="hero-visual">
          <div className="portrait-frame">
            <Image src="/anh1.jpg" alt="Le Thanh Tung, Applied AI and Full-Stack Developer" width={854} height={1280} sizes="(max-width: 600px) 220px, (max-width: 900px) 280px, 340px" preload className="hero-portrait" />
          </div>
          <div className="portrait-caption"><span className="eyebrow">The person behind the products</span><span>Developer. Builder. Lifelong learner.</span></div>
        </div>
      </div>
      <div className="hero-proof">
        <div className="hero-proof-intro"><span className="eyebrow">From code to real impact</span><span>S2G production snapshot · <time dateTime={PROJECT_SNAPSHOT.date}>{PROJECT_SNAPSHOT.label}</time></span></div>
        <dl>
          <div><dt>Registered learners</dt><dd>{PROJECT_METRICS.s2g.registeredAccounts.toLocaleString('en-US')}</dd></div>
          <div><dt>Recorded study hours</dt><dd>{Math.floor(PROJECT_METRICS.s2g.recordedHours).toLocaleString('en-US')}+</dd></div>
          <div><dt>Products built &amp; operated</dt><dd>6</dd></div>
        </dl>
      </div>
    </section>
  );
}
