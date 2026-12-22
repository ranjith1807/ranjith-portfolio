import { ArrowRight, Code2, FileText, Github, Linkedin, Mail, MapPin, Terminal } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Hero({ onOpenResume }) {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{personalInfo.status}</span>
            <span aria-hidden="true">·</span>
            <MapPin size={12} />
            <span>{personalInfo.location}</span>
          </div>

          <h1 className="hero-title">
            Hi, I&apos;m <span>{personalInfo.name}</span>
          </h1>

          <p className="hero-role">
            {personalInfo.role} &nbsp;|&nbsp; {personalInfo.tagline}
          </p>

          <p className="hero-lead">{personalInfo.shortLead}</p>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              <span>View Projects</span>
              <ArrowRight size={17} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              <Mail size={16} />
              <span>Contact Me</span>
            </a>
            <button type="button" className="btn btn-ghost" onClick={onOpenResume}>
              <FileText size={16} />
              <span>View Resume</span>
            </button>
          </div>

          <div className="hero-meta-row">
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

        <aside className="terminal-card" aria-label="Developer profile snapshot">
          <div className="terminal-header">
            <div className="terminal-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className="terminal-filename">ranjith.config.ts</span>
            <Terminal size={14} color="#64748b" aria-hidden="true" />
          </div>

          <pre className="terminal-body">
            <code>
              <span className="tok-comment">{'// Full Stack & Gen AI Engineer Profile\n'}</span>
              <span className="tok-kw">export const</span> developer = {'{\n'}
              {'  '}<span className="tok-key">name</span>: <span className="tok-str">&apos;Ranjith V&apos;</span>,{'\n'}
              {'  '}<span className="tok-key">location</span>: <span className="tok-str">&apos;Coimbatore, Tamil Nadu&apos;</span>,{'\n'}
              {'  '}<span className="tok-key">stack</span>: [<span className="tok-str">&apos;MongoDB&apos;</span>, <span className="tok-str">&apos;Express&apos;</span>, <span className="tok-str">&apos;React.js&apos;</span>, <span className="tok-str">&apos;Node.js&apos;</span>],{'\n'}
              {'  '}<span className="tok-key">genAI</span>: [<span className="tok-str">&apos;OpenAI API&apos;</span>, <span className="tok-str">&apos;Claude API&apos;</span>, <span className="tok-str">&apos;RAG&apos;</span>, <span className="tok-str">&apos;MCP&apos;</span>],{'\n'}
              {'  '}<span className="tok-key">highlights</span>: {'{\n'}
              {'    '}<span className="tok-key">concurrentReqs</span>: <span className="tok-str">&apos;500+ (&lt;200ms)&apos;</span>,{'\n'}
              {'    '}<span className="tok-key">recordsProcessed</span>: <span className="tok-str">&apos;1M+ rows&apos;</span>,{'\n'}
              {'    '}<span className="tok-key">dataIntegrity</span>: <span className="tok-str">&apos;99%&apos;</span>,{'\n'}
              {'    '}<span className="tok-key">cgpa</span>: <span className="tok-num">8.91</span>,{'\n'}
              {'  },\n'}
              {'  '}<span className="tok-key">available</span>: <span className="tok-kw">true</span>,{'\n'}
              {'};'}
            </code>
          </pre>

          <div className="terminal-footer">
            <span>B.E. Computer Science</span>
            <span className="terminal-live">
              <span className="status-dot" aria-hidden="true" />
              Ready to build
            </span>
          </div>
        </aside>
      </div>
    </section>
  );
}

