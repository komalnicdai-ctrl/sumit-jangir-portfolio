import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { type ProjectItem } from './data/portfolio';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SkillsOverview } from './components/SkillsOverview';
import { About } from './components/About';
import { SkillsDashboard } from './components/SkillsDashboard';
import { Projects } from './components/Projects';
import { ProjectModal } from './components/ProjectModal';
import { CyberTerminal } from './components/CyberTerminal';
import { EducationTimeline } from './components/EducationTimeline';
import { ContactForm } from './components/ContactForm';
import { CTABanner } from './components/CTABanner';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { CvNoticeModal } from './components/CvNoticeModal';

const OBSERVED_SECTION_IDS = [
  'home',
  'about',
  'skills',
  'projects',
  'education',
  'contact',
];

function getInitialTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  try {
    const stored = window.localStorage.getItem('sj-theme');
    if (stored === 'dark' || stored === 'light') return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  } catch {
    return 'light';
  }
}

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [cvNoticeOpen, setCvNoticeOpen] = useState(false);

  // Sync theme class on <html> and persist preference
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('sj-theme', theme);
    } catch {
      // Ignore storage errors (private browsing)
    }
  }, [theme]);

  // Active section scroll spy using IntersectionObserver
  useEffect(() => {
    const sections = OBSERVED_SECTION_IDS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () =>
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#E50914] focus:text-white focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>

        <ScrollProgress />

        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
          onCvClick={() => setCvNoticeOpen(true)}
        />

        <main id="main-content" className="flex-1">
          <Hero />
          <SkillsOverview />
          <About />
          <SkillsDashboard />
          <Projects onSelectProject={setSelectedProject} />
          <CyberTerminal />
          <EducationTimeline />
          <ContactForm />
          <CTABanner />
        </main>

        <Footer />

        <ScrollToTop />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <CvNoticeModal
          open={cvNoticeOpen}
          onClose={() => setCvNoticeOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
