import { useEffect } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div className="project-subtitle">{project.subtitle}</div>
            <h3 id="project-modal-title" className="project-title" style={{ marginBottom: 0 }}>
              {project.title}
            </h3>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <div className="modal-section">
          <h4>Overview</h4>
          <p className="about-text">{project.summary}</p>
        </div>

        <div className="modal-section">
          <h4>Key Deliverables</h4>
          <ul className="bullet-list" style={{ marginBottom: 0 }}>
            {project.bullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="modal-section">
          <h4>Architecture Highlights</h4>
          <ul className="bullet-list" style={{ marginBottom: 0 }}>
            {project.architecture.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="modal-section">
          <h4>Tech Stack</h4>
          <div className="chip-row">
            {project.stack.map((tech) => (
              <span key={tech} className="chip">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="project-actions" style={{ borderTop: '1px solid var(--border)' }}>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary btn-sm"
          >
            <Github size={15} />
            <span>Open GitHub</span>
          </a>

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <span>Live Demo</span>
              <ArrowUpRight size={15} />
            </a>
          ) : null}

          <button type="button" className="btn btn-ghost btn-sm" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

