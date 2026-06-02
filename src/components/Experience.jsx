import React from 'react';
import { Calendar, Briefcase } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: "Java Developer Intern",
      company: "Kinetix Trading Solutions",
      duration: "Oct 2025 – Apr 2026",
      bullets: [
        "Designed and implemented high-performance, scalable backend systems and robust enterprise REST APIs using Java and Spring Boot.",
        "Pioneered strict Test-Driven Development (TDD) methodologies, achieving a 30% reduction in production code regressions and bug rates.",
        "Formulated extensive unit and integration testing suites utilizing JUnit and PowerMockito to cover complex business logic.",
        "Optimized Hibernate and JPA entity mapping queries, reducing database latency and boosting overall API response rates.",
        "Actively participated in daily Agile standups, sprint reviews, and task estimation cycles using Jira and Bitbucket."
      ]
    },
    {
      role: "Spring Boot Intern",
      company: "Softpro India",
      duration: "Sep 2024 – Nov 2024",
      bullets: [
        "Constructed custom Spring Boot MVC applications featuring multi-tier architectures (Controller, Service, Repository layers).",
        "Engineered secure, RESTful endpoints and integrated custom database queries utilizing JDBC connection pools.",
        "Implemented standardized RESTful status mapping and produced clean API documentation for smooth team handoffs.",
        "Assisted in refining user schemas and database schema indexing strategies using MySQL to accelerate lookups."
      ]
    }
  ];

  return (
    <section id="experience" className="section">
      <div className="container">
        
        {/* Section Title */}
        <div className="fade-in">
          <h2 className="section-title">Work Experience</h2>
          <p className="section-subtitle">
            A comprehensive look at my professional training history, developer contributions, and team integrations.
          </p>
        </div>

        {/* Timeline */}
        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <div key={index} className={`timeline-entry fade-in delay-${index + 1}`}>
              <div className="timeline-dot"></div>
              <div className="timeline-card">
                
                <div className="timeline-header">
                  <div className="timeline-title-group">
                    <h3 className="timeline-role">{exp.role}</h3>
                    <span className="timeline-company">{exp.company}</span>
                  </div>
                  
                  <div className="timeline-duration">
                    <Calendar size={14} style={{ marginRight: '6px', verticalAlign: 'middle', display: 'inline-block' }} />
                    <span style={{ verticalAlign: 'middle' }}>{exp.duration}</span>
                  </div>
                </div>

                <ul className="timeline-bullets">
                  {exp.bullets.map((bullet, bulletIdx) => (
                    <li key={bulletIdx}>{bullet}</li>
                  ))}
                </ul>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;
