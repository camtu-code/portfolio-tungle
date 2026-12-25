import Link from 'next/link';
import Hero from '@/components/Hero';
import { PROFILE } from '@/data/profile';
import AIProductionStrengths from '@/components/AIProductionStrengths';
import StorySection from '@/components/StorySection';
import Projects from '@/components/Projects';
import CaseStudiesSection from '@/components/CaseStudiesSection';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Contact from '@/components/Contact';
import Philosophy from '@/components/Philosophy';

export const dynamic = 'force-static';
export const revalidate = 3600;

export default function Home() {
  return (
    <div className="portfolio">
      <Hero />
      <Projects />
      <AIProductionStrengths />
      <CaseStudiesSection />
      <Skills />
      <Experience />
      <StorySection />
      <Philosophy />
      <Contact />
      <footer className="site-footer">
        <div><a href="#home" className="footer-name">Le Thanh Tung<span> / </span>Developer &amp; builder</a><p>© {new Date().getFullYear()} · Crafted with care in Hanoi, Vietnam.</p></div>
        <nav aria-label="Social links"><Link href="/blog">Blog</Link><a href="/blog/feed.xml">RSS</a><a href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a><a href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href="https://s2gstudy.com" target="_blank" rel="noreferrer">S2G Study</a><a href="#home">Back to top</a></nav>
      </footer>
    </div>
  );
}
