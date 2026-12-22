import { GraduationCap, Layers, Mail, MapPin } from 'lucide-react';
import { impactMetrics, personalInfo } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';

export default function MetricsAndAbout() {
  const [ref, isVisible] = useInView();

  return (
    <>
      <section className="metrics-strip" aria-label="Key achievements">
        <div className="container metrics-grid">
          {impactMetrics.map((metric) => (
            <div key={metric.label} className="metric-card">
              <div className="metric-value">{metric.value}</div>
              <div className="metric-label">{metric.label}</div>
              <div className="metric-detail">{metric.detail}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="section">
        <div className="container">
          <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
            <div className="section-header">
              <span className="section-eyebrow">01 / Summary</span>
              <h2 className="section-title">Engineering reliable full-stack systems</h2>
            </div>

            <div className="about-panel">
              <p className="about-text">{personalInfo.summary}</p>

              <div className="about-facts">
                <div className="fact-row">
                  <div className="fact-icon">
                    <Layers size={16} />
                  </div>
                  <div>
                    <div className="fact-label">Primary Focus</div>
                    <div className="fact-value">MERN Stack &amp; Generative AI</div>
                  </div>
                </div>

                <div className="fact-row">
                  <div className="fact-icon">
                    <GraduationCap size={16} />
                  </div>
                  <div>
                    <div className="fact-label">Education</div>
                    <div className="fact-value">B.E. Computer Science · CGPA 8.91</div>
                  </div>
                </div>

                <div className="fact-row">
                  <div className="fact-icon">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <div className="fact-label">Based In</div>
                    <div className="fact-value">{personalInfo.location}</div>
                  </div>
                </div>

                <div className="fact-row">
                  <div className="fact-icon">
                    <Mail size={16} />
                  </div>
                  <div>
                    <div className="fact-label">Direct Email</div>
                    <a href={`mailto:${personalInfo.email}`} className="fact-value">
                      {personalInfo.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

