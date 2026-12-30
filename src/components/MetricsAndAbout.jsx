import { GraduationCap, Layers, Mail, MapPin } from 'lucide-react';
import { impactMetrics, personalInfo, techMarqueeItems } from '../data/portfolioData';
import { useCountUp, useInView, useSpotlight } from '../hooks/useInView';

function MetricCard({ metric, start, index }) {
  const onMove = useSpotlight();
  const count = useCountUp(metric.target, {
    decimals: metric.decimals,
    duration: 1200 + index * 120,
    start,
  });

  return (
    <div
      className="metric-card spotlight-card"
      style={{ '--i': index }}
      onMouseMove={onMove}
    >
      <div className="metric-value">
        {count}
        {metric.suffix}
      </div>
      <div className="metric-label">{metric.label}</div>
      <div className="metric-detail">{metric.detail}</div>
    </div>
  );
}

export default function MetricsAndAbout() {
  const [metricsRef, metricsVisible] = useInView({ threshold: 0.2 });
  const [aboutRef, aboutVisible] = useInView({ threshold: 0.16 });
  const onMove = useSpotlight();

  const marqueeLoop = [...techMarqueeItems, ...techMarqueeItems];

  return (
    <>
      <div className="marquee-band" aria-label="Technology stack ticker">
        <div className="marquee-track">
          {marqueeLoop.map((item, idx) => (
            <span key={`${item}-${idx}`} className="marquee-item">
              <span>{item}</span>
              <span className="marquee-dot" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>

      <section aria-label="Key achievements">
        <div className="container">
          <div
            ref={metricsRef}
            className={`metrics-grid reveal-stagger ${metricsVisible ? 'is-visible' : ''}`}
          >
            {impactMetrics.map((metric, idx) => (
              <MetricCard
                key={metric.label}
                metric={metric}
                start={metricsVisible}
                index={idx}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container">
          <div ref={aboutRef} className={`reveal ${aboutVisible ? 'is-visible' : ''}`}>
            <div className="section-header">
              <span className="section-eyebrow">01 · Profile</span>
              <h2 className="section-title">
                Building thoughtful <em>full-stack</em> software
              </h2>
            </div>

            <div className="about-panel spotlight-card" onMouseMove={onMove}>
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
