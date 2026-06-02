import React from 'react';

const About = () => {
  const pills = [
    "Backend Specialist",
    "REST API Design",
    "TDD",
    "Agile",
    "Full Stack"
  ];

  const stats = [
    {
      number: "2+",
      label: "Internships",
      desc: "Kinetix & Softpro India"
    },
    {
      number: "3+",
      label: "Core Projects",
      desc: "Full Stack & Microservices"
    },
    {
      number: "90%",
      label: "Bug Reduction",
      desc: "Trained in strict TDD frameworks"
    },
    {
      number: "2026",
      label: "B.Tech Graduation",
      desc: "CSE specialization"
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
                I am a dedicated <strong>Java Full Stack Developer</strong> based in Pune, India, with a strong passion for designing and building highly scalable, reliable, and secure backend systems. With a solid foundation in <strong>Spring Boot</strong> and enterprise architectures, I focus on constructing clean APIs that stand up to heavy production workloads.
              </p>
              <p>
                Through my professional internship experiences, I have learned the invaluable impact of the <strong>Test-Driven Development (TDD)</strong> methodology. Applying continuous automated testing and Mockito testing suites, I strive for near-zero regression, achieving up to 90% bug reduction in codebase maintenance.
              </p>
              <p>
                I hold a strong collaborative mindset and enjoy building modern, interactive frontends using Angular and React, integrating them seamlessly with backend databases. I thrive in Agile team environments, leveraging tools like Jira, Git, and Docker to coordinate clean cycles of integration and deployment.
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
