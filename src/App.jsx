import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MetricsAndAbout from './components/MetricsAndAbout';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Background from './components/Background';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import ResumeModal from './components/ResumeModal';
import AmbientCanvas from './components/AmbientCanvas';

const SECTION_IDS = ['about', 'experience', 'projects', 'skills', 'background', 'contact'];
const FLOATING_SHAPES = Array.from({ length: 14 }, (_, i) => i);

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('portfolio-theme-v2') || 'light';
    } catch {
      return 'light';
    }
  });
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('portfolio-theme-v2', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    let rafId = null;

    const updateScrollState = () => {
      const y = window.scrollY;
      setScrolled(y > 20);

      const probe = y + window.innerHeight * 0.34;
      let current = '';

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (probe >= el.offsetTop) {
          current = id;
        }
      }

      const nearBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 60;
      if (nearBottom) {
        current = 'contact';
      }

      setActiveSection(current);
      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateScrollState);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateScrollState();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  return (
    <div className="page-shell">
      <div className="ambient-backdrop" aria-hidden="true">
        <div className="ambient-aurora" />
        <div className="ambient-grid" />
        <div className="ambient-dots" />

        <div className="ambient-orb orb-1" />
        <div className="ambient-orb orb-2" />
        <div className="ambient-orb orb-3" />
        <div className="ambient-orb orb-4" />

        <div className="ambient-ring ring-1" />
        <div className="ambient-ring ring-2" />

        <div className="ambient-beam beam-h beam-h-1" />
        <div className="ambient-beam beam-h beam-h-2" />
        <div className="ambient-beam beam-v beam-v-1" />
        <div className="ambient-beam beam-v beam-v-2" />

        <div className="ambient-shapes">
          {FLOATING_SHAPES.map((i) => (
            <span key={i} className={`ambient-shape shape-${i + 1}`} />
          ))}
        </div>

        <AmbientCanvas theme={theme} />
      </div>

      <Navbar
        activeSection={activeSection}
        scrolled={scrolled}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main>
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <MetricsAndAbout />
        <Experience />
        <Projects onSelectProject={setSelectedProject} />
        <Skills />
        <Background />
        <Contact />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
