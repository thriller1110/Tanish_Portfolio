import React from 'react';
import { Award, Zap, Code, ShieldCheck, Mail, Cpu, CheckCircle } from 'lucide-react';

const Achievements = () => {
  const metrics = [
    {
      metric: "85%",
      label: "Unit Test Coverage",
      sub: "Achieved via TDD using JUnit and PowerMockito",
      icon: <ShieldCheck size={28} className="stat-icon" />
    },
    {
      metric: "~30%",
      label: "Defect Reduction",
      sub: "Fewer post-deployment defects in production",
      icon: <Zap size={28} className="stat-icon" />
    },
    {
      metric: "~25%",
      label: "API Latency Savings",
      sub: "Optimized Hibernate ORM query strategies",
      icon: <Code size={28} className="stat-icon" />
    },
    {
      metric: "~20%",
      label: "Integration Cost Cut",
      sub: "Streamlined cross-team Swagger documentation",
      icon: <Award size={28} className="stat-icon" />
    }
  ];

  const certifications = [
    {
      title: "AI Fluency: Framework and Foundations",
      issuer: "Anthropic Academy",
      status: "Completed",
      completed: true
    },
    {
      title: "Introduction to MCP (Model Context Protocol)",
      issuer: "Anthropic Academy",
      status: "Completed",
      completed: true
    },
    {
      title: "AWS Cloud Practitioner",
      issuer: "Amazon Web Services",
      status: "In Progress (2026)",
      completed: false
    },
    {
      title: "Oracle Java SE Foundations",
      issuer: "Oracle",
      status: "In Progress (2026)",
      completed: false
    }
  ];

  return (
    <section id="achievements" className="section">
      <div className="container">
        
        {/* Title */}
        <div className="fade-in text-center" style={{ textAlign: 'center' }}>
          <h2 className="section-title">Performance Metrics</h2>
          <p className="section-subtitle" style={{ margin: '0 auto 60px auto' }}>
            Quantifiable benchmarks and measurable results demonstrating my technical impact and coding standards.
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

        {/* Certifications Section */}
        <div className="fade-in text-center" style={{ textAlign: 'center', marginTop: '100px' }}>
          <h2 className="section-title">Certifications</h2>
          <p className="section-subtitle" style={{ margin: '0 auto 60px auto' }}>
            Continuous learning credentials validating my specialized knowledge in AI, cloud systems, and core Java.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="certs-grid fade-in delay-2" style={{ marginBottom: '80px' }}>
          {certifications.map((cert, index) => (
            <div key={index} className="cert-card">
              <div className="cert-icon-wrapper">
                <Cpu size={24} className="cert-icon" />
              </div>
              <div className="cert-info">
                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-issuer">{cert.issuer}</p>
              </div>
              <span className={`cert-status-badge ${cert.completed ? 'completed' : 'in-progress'}`}>
                {cert.completed ? <CheckCircle size={12} /> : null}
                {cert.status}
              </span>
            </div>
          ))}
        </div>

        {/* Full-width CTA Banner */}
        <div className="cta-banner fade-in delay-3">
          <div className="cta-content">
            <h3 className="cta-title">Open to Java & Backend Roles</h3>
            <p className="cta-subtext">
              Actively seeking software developer positions in Pune, Maharashtra, or remote settings.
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
