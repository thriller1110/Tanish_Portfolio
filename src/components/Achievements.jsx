import React from 'react';
import { Award, Zap, Code, ShieldCheck, Mail } from 'lucide-react';

const Achievements = () => {
  const metrics = [
    {
      metric: "90%",
      label: "Bug Reduction",
      sub: "Achieved via TDD and unit testing coverage",
      icon: <ShieldCheck size={28} className="stat-icon" />
    },
    {
      metric: "30%",
      label: "Fewer Deploys Needed",
      sub: "Optimized regression checks and pre-deploys",
      icon: <Zap size={28} className="stat-icon" />
    },
    {
      metric: "3+",
      label: "Scalable Projects",
      sub: "Robust backend microservices and databases",
      icon: <Code size={28} className="stat-icon" />
    },
    {
      metric: "2",
      label: "Internships",
      sub: "Hands-on enterprise Java training environments",
      icon: <Award size={28} className="stat-icon" />
    }
  ];

  return (
    <section id="achievements" className="section">
      <div className="container">
        
        {/* Title */}
        <div className="fade-in text-center" style={{ textAlign: 'center' }}>
          <h2 className="section-title">Performance Metrics</h2>
          <p className="section-subtitle" style={{ margin: '0 auto 60px auto' }}>
            Tangible results and quantitative benchmarks highlighting my dedication to writing clean, reliable code.
          </p>
        </div>

        {/* Metric Cards Grid */}
        <div className="achievements-grid fade-in delay-1">
          {metrics.map((item, index) => (
            <div key={index} className="achievement-card">
              <div style={{ color: 'var(--blue)', display: 'inline-block', marginBottom: '12px' }}>
                {item.icon}
              </div>
              <div className="achievement-metric">{item.metric}</div>
              <div className="achievement-label">{item.label}</div>
              <p style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: '8px' }}>{item.sub}</p>
            </div>
          ))}
        </div>

        {/* Full-width CTA Banner */}
        <div className="cta-banner fade-in delay-2">
          <div className="cta-content">
            <h3 className="cta-title">Open to Java / Backend / Full Stack Roles</h3>
            <p className="cta-subtext">
              Actively seeking software developer positions in Pune, Nagpur, or remote settings.
            </p>
          </div>
          <div className="cta-btn-wrapper">
            <a href="mailto:ag.tanish.2003@gmail.com" className="btn cta-btn">
              <Mail size={18} />
              Let's Connect
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Achievements;
