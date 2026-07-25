import React from 'react';
import { Calendar, Briefcase } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: "Java Developer Intern",
      company: "Kinetix Trading Solutions",
      duration: "Oct 2025 – Apr 2026",
      bullets: [
        "Designed, developed, and deployed 10+ scalable RESTful backend services using Java and Spring Boot for production-level workflows.",
        "Achieved ~85% unit test coverage by implementing TDD with JUnit and PowerMockito, reducing post-deployment defects by approximately 30%.",
        "Optimized Hibernate ORM mappings and database query strategies, improving average API response time by ~25% across key endpoints.",
        "Delivered features across 6+ Agile sprints collaborating with cross-functional teams and tracking progress via Jira.",
        "Designed and consumed 15+ JSON-based APIs with robust exception handling, clean code practices, and proper documentation."
      ]
    },
    {
      role: "Java / Spring Boot Intern",
      company: "SoftPro India",
      duration: "Sep 2024 – Nov 2024",
      bullets: [
        "Built 5+ backend modules using Spring Boot MVC architecture, covering end-to-end feature development within a 3-month engagement.",
        "Developed and documented 8+ RESTful APIs integrated with MySQL databases via JDBC, improving API reusability across modules.",
        "Reduced cross-team integration issues by ~20% through enhanced API documentation and frontend integration support.",
        "Managed Maven-based project dependencies and followed modular coding practices across a multi-component codebase."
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
