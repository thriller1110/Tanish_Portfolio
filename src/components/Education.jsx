import React from 'react';
import { GraduationCap, Award, BookOpen } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="section section-dark">
      <div className="container">
        
        {/* Title */}
        <div className="fade-in">
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">
            My academic foundation in computer science and software engineering principles.
          </p>
        </div>

        {/* High-fidelity Education Card */}
        <div className="education-card fade-in delay-1">
          <div className="edu-info">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div className="contact-icon-box" style={{ width: '40px', height: '40px' }}>
                <GraduationCap size={20} />
              </div>
              <h3 className="edu-degree">Bachelor of Technology (B.Tech)</h3>
            </div>
            
            <h4 className="edu-school">Computer Science & Engineering</h4>
            <p className="edu-meta" style={{ fontWeight: '600', color: 'var(--navy)' }}>
              SR Group of Institutions
            </p>
            <p className="edu-meta" style={{ marginBottom: '20px' }}>
              2022 – 2026 · Pune, Maharashtra, India
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '8px' }}>
              <span className="project-tag" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <BookOpen size={12} />
                Data Structures & Algorithms
              </span>
              <span className="project-tag" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <BookOpen size={12} />
                Database Management Systems (DBMS)
              </span>
              <span className="project-tag" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <BookOpen size={12} />
                Software Engineering
              </span>
            </div>
          </div>

          {/* CGPA Highlights Display */}
          <div className="edu-gpa-box">
            <div style={{ display: 'flex', justifyContent: 'center', color: 'var(--blue)', marginBottom: '4px' }}>
              <Award size={20} />
            </div>
            <div className="edu-gpa-val">7.2</div>
            <div className="edu-gpa-label">Cumulative CGPA</div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Education;
