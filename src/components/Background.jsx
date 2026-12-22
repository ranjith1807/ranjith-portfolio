import { Award, GraduationCap } from 'lucide-react';
import { certifications, education } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';

export default function Background() {
  const [ref, isVisible] = useInView();

  return (
    <section id="background" className="section">
      <div className="container">
        <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="section-header">
            <span className="section-eyebrow">05 / Background</span>
            <h2 className="section-title">Education &amp; Certifications</h2>
            <p className="section-desc">
              Strong Computer Science foundation paired with continuous learning in Generative AI, cloud infrastructure, and Linux systems.
            </p>
          </div>

          <div className="background-grid">
            <div className="panel-card">
              <h3 className="panel-heading">
                <GraduationCap size={20} />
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

            <div className="panel-card">
              <h3 className="panel-heading">
                <Award size={20} />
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

