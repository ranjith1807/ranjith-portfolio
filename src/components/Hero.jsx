import { useState } from 'react';
import { ArrowRight, Code2, FileText, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { heroStackSnapshots, personalInfo } from '../data/portfolioData';
import { useTypeCycle } from '../hooks/useInView';

export default function Hero({ onOpenResume }) {
  const [activeId, setActiveId] = useState(heroStackSnapshots[0].id);
  const typedRole = useTypeCycle(personalInfo.rotatingRoles);
  const activeSnapshot =
    heroStackSnapshots.find((item) => item.id === activeId) || heroStackSnapshots[0];

  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="status-pill hero-enter" style={{ '--delay': '40ms' }}>
            <span className="status-dot" aria-hidden="true" />
            <span>{personalInfo.status}</span>
            <span className="status-sep" aria-hidden="true">|</span>
            <span className="status-loc">
              <MapPin size={12} />
              {personalInfo.location}
            </span>
          </div>

          <h1 className="hero-title hero-enter" style={{ '--delay': '120ms' }}>
            Engineering work as{' '}
            <span className="accent-italic">{personalInfo.name}</span>
          </h1>

          <div className="hero-role-row hero-enter" style={{ '--delay': '200ms' }}>
            <span className="role-prefix">//</span>
            <span className="role-typed" aria-live="polite">
              {typedRole}
              <span className="role-caret" aria-hidden="true" />
            </span>
          </div>

          <p className="hero-lead hero-enter" style={{ '--delay': '270ms' }}>
            {personalInfo.shortLead}
          </p>

          <div className="hero-cta hero-enter" style={{ '--delay': '340ms' }}>
            <a href="#projects" className="btn btn-primary">
              <span>Explore Projects</span>
              <ArrowRight size={17} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              <Mail size={16} />
              <span>Get in Touch</span>
            </a>
            <button type="button" className="btn btn-ghost" onClick={onOpenResume}>
              <FileText size={16} />
              <span>View Resume</span>
            </button>
          </div>

          <div className="hero-meta-row hero-enter" style={{ '--delay': '410ms' }}>
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noreferrer"
              className="social-pill"
            >
              <Github size={15} />
              <span>GitHub</span>
            </a>
            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="social-pill"
            >
              <Linkedin size={15} />
              <span>LinkedIn</span>
            </a>
            <a
              href={personalInfo.socials.leetcode}
              target="_blank"
              rel="noreferrer"
              className="social-pill"
            >
              <Code2 size={15} />
              <span>LeetCode</span>
            </a>
          </div>
        </div>

        <aside
          className="hero-showcase hero-enter"
          style={{ '--delay': '260ms' }}
          aria-label="Interactive capability snapshot"
        >
          <div className="showcase-top">
            <span className="showcase-label">Capability Matrix</span>
            <span className="showcase-live">
              <i aria-hidden="true" />
              {activeSnapshot.status}
            </span>
          </div>

          <div className="showcase-tabs" role="tablist" aria-label="Core capability domains">
            {heroStackSnapshots.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activeId === item.id}
                className={`showcase-tab ${activeId === item.id ? 'active' : ''}`}
                onClick={() => setActiveId(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div key={activeSnapshot.id} className="showcase-panel">
            <h2 className="showcase-heading">{activeSnapshot.heading}</h2>
            <p className="showcase-desc">{activeSnapshot.description}</p>

            <div className="showcase-metrics">
              {activeSnapshot.metrics.map((m) => (
                <div key={m.k} className="showcase-metric">
                  <span>{m.k}</span>
                  <strong>{m.v}</strong>
                </div>
              ))}
            </div>

            <div className="showcase-tags">
              {activeSnapshot.tags.map((tag) => (
                <span key={tag} className="showcase-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="showcase-foot">
            <span>B.E. Computer Science · 8.91 CGPA</span>
            <strong>Open to work</strong>
          </div>
        </aside>
      </div>
    </section>
  );
}
