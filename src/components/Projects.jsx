import { ArrowUpRight, Github, Info } from 'lucide-react';
import { projects } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';

function EcommercePreview() {
  return (
    <div className="project-preview blue" aria-hidden="true">
      <div className="mock-window">
        <div className="mock-bar">
          <div className="mock-dots">
            <i />
            <i />
            <i />
          </div>
          <span>tech-shop.app</span>
          <span className="mock-badge">JWT · RBAC</span>
        </div>
        <div className="mock-content">
          <div className="mock-shop-grid">
            <div className="mock-product">
              <div className="mock-thumb" />
              <div className="mock-line" />
              <div className="mock-line short" style={{ marginTop: 4 }} />
            </div>
            <div className="mock-product">
              <div className="mock-thumb" />
              <div className="mock-line" />
              <div className="mock-line short" style={{ marginTop: 4 }} />
            </div>
            <div className="mock-product">
              <div className="mock-thumb" />
              <div className="mock-line" />
              <div className="mock-line short" style={{ marginTop: 4 }} />
            </div>
          </div>
          <div className="mock-shop-foot">
            <span className="mock-badge">Redux Toolkit Cart</span>
            <span className="mock-badge green">PayPal Checkout Ready</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function FinancePreview() {
  const bars = [
    { inH: 62, outH: 34 },
    { inH: 78, outH: 48 },
    { inH: 54, outH: 38 },
    { inH: 88, outH: 42 },
    { inH: 74, outH: 52 },
    { inH: 94, outH: 36 },
  ];

  return (
    <div className="project-preview emerald" aria-hidden="true">
      <div className="mock-window">
        <div className="mock-bar">
          <div className="mock-dots">
            <i />
            <i />
            <i />
          </div>
          <span>finance-tracker.app</span>
          <span className="mock-badge green">Google Auth</span>
        </div>
        <div className="mock-content">
          <div className="mock-kpi-row">
            <div className="mock-kpi">
              <span>Balance</span>
              <strong>+42%</strong>
            </div>
            <div className="mock-kpi">
              <span>Income</span>
              <strong>Live Sync</strong>
            </div>
            <div className="mock-kpi">
              <span>Data I/O</span>
              <strong>CSV Async</strong>
            </div>
          </div>
          <div className="mock-chart">
            {bars.map((bar, idx) => (
              <div key={idx} className="mock-bar-col">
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
  const [ref, isVisible] = useInView();

  return (
    <section id="projects" className="section">
      <div className="container">
        <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="section-header">
            <span className="section-eyebrow">03 / Projects</span>
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-desc">
              Full-stack web applications showcasing end-to-end authentication, state management, payment integration, real-time dashboards, and asynchronous data processing.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article key={project.id} className="project-card">
                {project.previewType === 'ecommerce' ? <EcommercePreview /> : <FinancePreview />}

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
                      <span>View Details</span>
                      <ArrowUpRight size={15} />
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <Github size={14} />
                      <span>GitHub</span>
                    </a>

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-ghost btn-sm"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight size={14} />
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* <p className="note-hint">
            <Info size={14} />
            <span>
              Tip: Add your exact repo and live deployment URLs for each project inside{' '}
              <code>src/data/portfolioData.js</code> to enable direct Live Demo buttons.
            </span>
          </p> */}
        </div>
      </div>
    </section>
  );
}

