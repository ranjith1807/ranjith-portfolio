import { ArrowUpRight, Github } from 'lucide-react';
import { projects } from '../data/portfolioData';
import { useInView, useSpotlight } from '../hooks/useInView';

function EcommercePreview({ number }) {
  return (
    <div className="project-preview emerald" aria-hidden="true">
      <span className="project-num">{number}</span>
      <div className="mock-window">
        <div className="mock-bar">
          <div className="mock-dots">
            <i />
            <i />
            <i />
          </div>
          <span>tech-shop-bay.vercel.app</span>
          <span className="mock-badge">JWT · RBAC</span>
        </div>
        <div className="mock-content">
          <div className="mock-shop-grid">
            <div className="mock-product">
              <div className="mock-thumb" />
              <div className="mock-line" />
              <div className="mock-line short" />
            </div>
            <div className="mock-product">
              <div className="mock-thumb" />
              <div className="mock-line" />
              <div className="mock-line short" />
            </div>
            <div className="mock-product">
              <div className="mock-thumb" />
              <div className="mock-line" />
              <div className="mock-line short" />
            </div>
          </div>
          <div className="mock-shop-foot">
            <span className="mock-badge">Redux Toolkit Cart</span>
            <span className="mock-badge steel">PayPal Checkout</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function FinancePreview({ number }) {
  const bars = [
    { inH: 60, outH: 32 },
    { inH: 78, outH: 46 },
    { inH: 52, outH: 38 },
    { inH: 90, outH: 42 },
    { inH: 74, outH: 50 },
    { inH: 95, outH: 36 },
  ];

  return (
    <div className="project-preview steel" aria-hidden="true">
      <span className="project-num">{number}</span>
      <div className="mock-window">
        <div className="mock-bar">
          <div className="mock-dots">
            <i />
            <i />
            <i />
          </div>
          <span>finance-tracker.vercel.app</span>
          <span className="mock-badge steel">Google Auth</span>
        </div>
        <div className="mock-content">
          <div className="mock-kpi-row">
            <div className="mock-kpi">
              <span>Trend</span>
              <strong>Live Sync</strong>
            </div>
            <div className="mock-kpi">
              <span>Charts</span>
              <strong>Ant Design</strong>
            </div>
            <div className="mock-kpi">
              <span>Data I/O</span>
              <strong>CSV Async</strong>
            </div>
          </div>
          <div className="mock-chart">
            {bars.map((bar, idx) => (
              <div key={idx} className="mock-bar-col" style={{ '--b': idx }}>
                <div className="bar-in" style={{ height: `${bar.inH}%` }} />
                <div className="bar-out" style={{ height: `${bar.outH}%` }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects({ onSelectProject }) {
  const [ref, isVisible] = useInView({ threshold: 0.14 });
  const onMove = useSpotlight();

  return (
    <section id="projects" className="section">
      <div className="container">
        <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="section-header">
            <span className="section-eyebrow">03 · Selected Work</span>
            <h2 className="section-title">
              Featured <em>projects</em>
            </h2>
            <p className="section-desc">
              Full-stack web applications deployed live with complete authentication, state management, payment integration, real-time dashboards, and asynchronous data processing.
            </p>
          </div>

          <div className={`projects-grid reveal-stagger ${isVisible ? 'is-visible' : ''}`}>
            {projects.map((project, idx) => (
              <article
                key={project.id}
                className="project-card spotlight-card"
                style={{ '--i': idx }}
                onMouseMove={onMove}
              >
                {project.previewType === 'ecommerce' ? (
                  <EcommercePreview number={project.number} />
                ) : (
                  <FinancePreview number={project.number} />
                )}

                <div className="project-body">
                  <div className="project-subtitle">{project.subtitle}</div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-summary">{project.summary}</p>

                  <div className="chip-row">
                    {project.stack.map((tech) => (
                      <span key={tech} className="chip">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions">
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => onSelectProject(project)}
                    >
                      <span>Case Study</span>
                      <ArrowUpRight size={15} />
                    </button>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight size={14} />
                    </a>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-ghost btn-sm"
                    >
                      <Github size={14} />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
