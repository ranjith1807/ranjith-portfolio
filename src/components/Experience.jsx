import { Calendar } from 'lucide-react';
import { experiences } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';

export default function Experience() {
  const [ref, isVisible] = useInView();

  return (
    <section id="experience" className="section">
      <div className="container">
        <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="section-header">
            <span className="section-eyebrow">02 / Experience</span>
            <h2 className="section-title">Professional Experience</h2>
            <p className="section-desc">
              Hands-on internship experience shipping responsive React.js apps, high-concurrency Node.js APIs, and large-scale ETL data pipelines.
            </p>
          </div>

          <div className="timeline">
            {experiences.map((exp) => (
              <div key={exp.id} className="timeline-item">
                <div className="timeline-marker" aria-hidden="true" />
                <article className="exp-card">
                  <div className="exp-top">
                    <div>
                      <h3 className="exp-role">{exp.role}</h3>
                      <div className="exp-company">{exp.company}</div>
                    </div>

                    <div className="exp-meta">
                      <span className="period-badge">
                        <Calendar size={13} />
                        {exp.period}
                      </span>
                      <span className="exp-type">{exp.type}</span>
                    </div>
                  </div>

                  <ul className="bullet-list">
                    {exp.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>

                  <div className="chip-row">
                    {exp.tags.map((tag) => (
                      <span key={tag} className="chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

