import Hero from '@/components/Hero';
import AIProductionStrengths from '@/components/AIProductionStrengths';
import StorySection from '@/components/StorySection';
import Projects from '@/components/Projects';
import CaseStudiesSection from '@/components/CaseStudiesSection';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Contact from '@/components/Contact';
import Philosophy from '@/components/Philosophy';

export const dynamic = 'force-static';
export const revalidate = 3600; // ISR: update cache every 1 hour

export default function Home() {
  return (
    <>
      <div className="flex flex-col gap-24 md:gap-32 mt-12 md:mt-24">
        <Hero />
        <AIProductionStrengths />
        <StorySection />
        <Projects />
        <CaseStudiesSection />
        <Skills />
        <Philosophy />
        <Experience />
        <Contact />
      </div>

      <footer className="mt-24 pt-8 border-t-2 border-zinc-300 dark:border-zinc-700 text-sm text-zinc-500 dark:text-zinc-400 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} Le Thanh Tung. Based in Hanoi, Vietnam.</p>
        <div className="flex gap-4">
          <a href="https://github.com/camtu-code" target="_blank" rel="noreferrer" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">GitHub</a>
          <a href="https://github.com/AI20K-Build-Phase-Cohort-5/P-033" target="_blank" rel="noreferrer" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">Carevia P-033</a>
          <a href="https://s2g.io.vn" target="_blank" rel="noreferrer" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">S2G Study</a>
        </div>
      </footer>
    </>
  );
}
