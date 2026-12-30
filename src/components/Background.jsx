import { Award, GraduationCap } from 'lucide-react';
import { certifications, education } from '../data/portfolioData';
import { useInView, useSpotlight } from '../hooks/useInView';

export default function Background() {
  const [ref, isVisible] = useInView({ threshold: 0.14 });
  const onMove = useSpotlight();

  return (
    <section id="background" className="section">
      <div className="container">
        <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="section-header">
            <span className="section-eyebrow">05 · Credentials</span>
            <h2 className="section-title">
              Education &amp; <em>certifications</em>
            </h2>
            <p className="section-desc">
              Strong Computer Science foundation complemented by intensive full-stack training, Anthropic AI coursework, AWS cloud essentials, and Linux fundamentals.
            </p>
          </div>

          <div className={`background-grid reveal-stagger ${isVisible ? 'is-visible' : ''}`}>
            <div className="panel-card spotlight-card" style={{ '--i': 0 }} onMouseMove={onMove}>
              <h3 className="panel-heading">
                <GraduationCap size={21} />
                <span>Education</span>
              </h3>

              <div className="edu-list">
                {education.map((item) => (
                  <article key={item.id} className="edu-item">
                    <div className="edu-head">
                      <h4 className="edu-name">{item.institution}</h4>
                      <span className="edu-period">{item.period}</span>
                    </div>
                    <p className="edu-program">{item.program}</p>
                    {item.highlight && <span className="edu-badge">{item.highlight}</span>}
                  </article>
                ))}
              </div>
            </div>

            <div className="panel-card spotlight-card" style={{ '--i': 1 }} onMouseMove={onMove}>
              <h3 className="panel-heading">
                <Award size={21} />
                <span>Certifications</span>
              </h3>

              <div className="cert-list">
                {certifications.map((cert) => (
                  <article key={cert.id} className="cert-item">
                    <div>
                      <h4 className="cert-title">{cert.title}</h4>
                      <p className="cert-issuer">{cert.issuer}</p>
                    </div>
                    <span className="cert-tag">{cert.tag}</span>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
