import { useState } from 'react';
import { Cloud, Code2, Cpu, Database, Layout, Server, Sparkles, Wrench } from 'lucide-react';
import { skillCategories, skillFilterTabs } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';

const ICON_MAP = {
  Code2,
  Layout,
  Server,
  Database,
  Sparkles,
  Cloud,
  Wrench,
  Cpu,
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState('All');
  const [ref, isVisible] = useInView();

  const filtered =
    activeTab === 'All'
      ? skillCategories
      : skillCategories.filter((cat) => cat.filterGroup === activeTab);

  return (
    <section id="skills" className="section">
      <div className="container">
        <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="section-header">
            <span className="section-eyebrow">04 / Technical Skills</span>
            <h2 className="section-title">Stack &amp; Capabilities</h2>
            <p className="section-desc">
              Spanning modern React.js frontends, Node.js/Express APIs, relational and NoSQL databases, cloud tooling, and Generative AI integrations.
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
                {tab}
              </button>
            ))}
          </div>

          <div className="skills-grid">
            {filtered.map((category) => {
              const Icon = ICON_MAP[category.icon] || Code2;
              return (
                <article key={category.id} className="skill-card">
                  <div className="skill-card-head">
                    <div className="skill-icon">
                      <Icon size={18} />
                    </div>
                    <h3 className="skill-card-title">{category.title}</h3>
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

