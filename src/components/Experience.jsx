import { Calendar } from 'lucide-react';
import { experiences } from '../data/portfolioData';
import { useInView, useSpotlight } from '../hooks/useInView';

export default function Experience() {
  const [ref, isVisible] = useInView({ threshold: 0.12 });
  const onMove = useSpotlight();

  return (
    <section id="experience" className="section">
      <div className="container">
        <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="section-header">
            <span className="section-eyebrow">02 · Experience</span>
            <h2 className="section-title">
              Freelance &amp; <em>industry</em> track record
            </h2>
            <p className="section-desc">
              Shipping production grocery platforms, high-concurrency Express.js APIs, and large-scale ETL data pipelines across freelance and engineering internships.
            </p>
          </div>

          <div className={`timeline reveal-stagger ${isVisible ? 'is-visible' : ''}`}>
            <div className="timeline-rail" aria-hidden="true">
              <div className="timeline-rail-fill" />
            </div>

            {experiences.map((exp, idx) => (
              <div
                key={exp.id}
                className="timeline-item"
                style={{ '--i': idx + 1 }}
              >
                <div className="timeline-node" aria-hidden="true">
                  {exp.index}
                </div>

                <article
                  className="exp-card spotlight-card"
                  onMouseMove={onMove}
                >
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
