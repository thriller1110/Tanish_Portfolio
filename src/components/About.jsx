import React from 'react';

const About = () => {
  const pills = [
    "Backend Engineering",
    "REST API Design",
    "TDD (JUnit & Mockito)",
    "Database Optimization",
    "Docker & CI/CD",
    "Clean Architecture"
  ];

  const stats = [
    {
      number: "2",
      label: "Internships",
      desc: "Kinetix & SoftPro India"
    },
    {
      number: "3",
      label: "Core Projects",
      desc: "Task, Insurance & Calmora"
    },
    {
      number: "85%",
      label: "Test Coverage",
      desc: "JUnit & PowerMockito suites"
    },
    {
      number: "30%",
      label: "Defect Reduction",
      desc: "Achieved via TDD workflow"
    }
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-grid">
          
          {/* Left Narrative Column */}
          <div className="about-story fade-in">
            <h2 className="section-title">About Me</h2>
            <p className="section-subtitle">A deep dive into my engineering journey and programming philosophy.</p>
            
            <div className="about-text">
              <p>
                I am a dedicated <strong>Java Backend Developer</strong> based in Pune, India, with a strong passion for designing and developing scalable, reliable, and secure backend applications. With a solid foundation in <strong>Java 17, Spring Boot 3.x</strong>, and Hibernate/JPA, I focus on building robust APIs and optimizing database query performance.
              </p>
              <p>
                Through my software development internships, I have experienced the significant impact of the <strong>Test-Driven Development (TDD)</strong> methodology. Implementing extensive unit and integration tests using JUnit and PowerMockito, I have helped reduce post-deployment defects by approximately 30% while achieving ~85% test coverage.
              </p>
              <p>
                I possess a strong collaborative mindset, working across cross-functional teams in Agile sprints. I am comfortable with cloud fundamentals (AWS) and modern DevOps practices including Docker containerization, Flyway database schema versioning, and CI/CD pipelines, ensuring reliable software delivery.
              </p>
            </div>

            <div className="pills-container">
              {pills.map((pill, index) => (
                <span key={index} className="pill">
                  {pill}
                </span>
              ))}
            </div>
          </div>

          {/* Right Metrics Grid */}
          <div className="stats-grid fade-in delay-2">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <span className="stat-number">{stat.number}</span>
                <span className="stat-label">{stat.label}</span>
                <span className="stat-desc">{stat.desc}</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
