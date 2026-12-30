import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import {
  certifications,
  education,
  experiences,
  personalInfo,
  projects,
  skillCategories,
} from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-dialog wide printable-resume"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h3 id="resume-modal-title" className="project-title" style={{ marginBottom: 4 }}>
              {personalInfo.name}
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
              {personalInfo.tagline}
            </p>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 4 }}>
              {personalInfo.location} · {personalInfo.email} · {personalInfo.phone}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8 }} className="no-print">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => window.print()}
            >
              <Printer size={14} />
              <span>Print / PDF</span>
            </button>
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Close resume">
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="resume-sheet">
          <div className="resume-block">
            <h5>Professional Summary</h5>
            <p className="resume-summary-text">{personalInfo.summary}</p>
          </div>

          <div className="resume-block">
            <h5>Technical Skills</h5>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {skillCategories.map((cat) => (
                <p key={cat.id} className="resume-summary-text">
                  <strong style={{ color: 'var(--text)' }}>{cat.title}:</strong>{' '}
                  {cat.skills.join(', ')}
                </p>
              ))}
            </div>
          </div>

          <div className="resume-block">
            <h5>Professional Experience</h5>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {experiences.map((exp) => (
                <div key={exp.id}>
                  <div className="resume-row-head">
                    <strong>
                      {exp.role} — {exp.company}
                    </strong>
                    <span className="resume-period">{exp.period}</span>
                  </div>
                  <ul className="bullet-list" style={{ marginTop: 6, marginBottom: 0 }}>
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="resume-block">
            <h5>Projects</h5>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {projects.map((proj) => (
                <div key={proj.id}>
                  <div className="resume-row-head">
                    <strong>
                      {proj.title}{' '}
                      <span style={{ fontWeight: 400, color: 'var(--text-muted)' }}>
                        ({proj.stack.slice(0, 6).join(', ')})
                      </span>
                    </strong>
                    <span className="resume-links">
                      <a href={proj.githubUrl} target="_blank" rel="noreferrer">
                        GitHub
                      </a>
                      {proj.liveUrl && (
                        <a href={proj.liveUrl} target="_blank" rel="noreferrer">
                          Live Demo
                        </a>
                      )}
                    </span>
                  </div>
                  <ul className="bullet-list" style={{ marginTop: 6, marginBottom: 0 }}>
                    {proj.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="resume-block">
            <h5>Education</h5>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {education.map((edu) => (
                <div key={edu.id} className="resume-row-head">
                  <div>
                    <strong>{edu.institution}</strong> — {edu.program}
                    {edu.highlight ? ` (${edu.highlight})` : ''}
                  </div>
                  <span className="resume-period">{edu.period}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="resume-block">
            <h5>Certifications</h5>
            <ul className="bullet-list" style={{ marginBottom: 0 }}>
              {certifications.map((cert) => (
                <li key={cert.id}>
                  <strong>{cert.title}</strong> — {cert.issuer}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
