import { useState } from 'react';
import { Code2, Database, Layout, Server, ShieldCheck, Sparkles, Wrench } from 'lucide-react';
import { skillCategories, skillFilterTabs } from '../data/portfolioData';
import { useInView, useSpotlight } from '../hooks/useInView';

const ICON_MAP = {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
  Sparkles,
  ShieldCheck,
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState('All');
  const [ref, isVisible] = useInView({ threshold: 0.12 });
  const onMove = useSpotlight();

  const filtered =
    activeTab === 'All'
      ? skillCategories
      : skillCategories.filter((cat) => cat.filterGroup === activeTab);

  const countForTab = (tab) => {
    const groups =
      tab === 'All'
        ? skillCategories
        : skillCategories.filter((cat) => cat.filterGroup === tab);
    return groups.reduce((acc, g) => acc + g.skills.length, 0);
  };

  return (
    <section id="skills" className="section">
      <div className="container">
        <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="section-header">
            <span className="section-eyebrow">04 · Technical Stack</span>
            <h2 className="section-title">
              Skills &amp; <em>engineering</em> toolkit
            </h2>
            <p className="section-desc">
              Spanning languages, responsive React.js frontends, Express.js APIs, cloud databases, DevOps workflows, Generative AI integrations, testing, and CS fundamentals.
            </p>
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Filter skills by category">
            {skillFilterTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                className={`filter-tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                <span>{tab}</span>
                <span className="tab-count">{countForTab(tab)}</span>
              </button>
            ))}
          </div>

          <div key={activeTab} className="skills-grid">
            {filtered.map((category, idx) => {
              const Icon = ICON_MAP[category.icon] || Code2;
              return (
                <article
                  key={category.id}
                  className="skill-card spotlight-card"
                  style={{ '--i': idx }}
                  onMouseMove={onMove}
                >
                  <div className="skill-card-head">
                    <div className="skill-head-left">
                      <div className="skill-icon">
                        <Icon size={18} />
                      </div>
                      <h3 className="skill-card-title">{category.title}</h3>
                    </div>
                    <span className="skill-group-tag">{category.skills.length} tools</span>
                  </div>

                  <div className="skill-tags">
                    {category.skills.map((skill) => (
                      <span key={skill} className="skill-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
