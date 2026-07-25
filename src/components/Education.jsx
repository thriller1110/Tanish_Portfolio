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
              2022 – 2026 · Jhansi, Uttar Pradesh, India (AKTU)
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
            <div className="edu-gpa-val">6.9</div>
            <div className="edu-gpa-label">Cumulative CGPA</div>
          </div>
        </div>

        {/* Schooling Cards Grid */}
        <div className="schooling-cards fade-in delay-2" style={{ display: 'flex', gap: '24px', maxWidth: '800px', margin: '24px auto 0 auto', flexWrap: 'wrap' }}>
          <div className="education-card school-card" style={{ flex: '1 1 350px', padding: '24px' }}>
            <div className="edu-info">
              <h3 className="edu-degree" style={{ fontSize: '1.2rem' }}>ISC (Class XII)</h3>
              <h4 className="edu-school" style={{ fontSize: '0.95rem', color: 'var(--blue)', marginBottom: '4px' }}>Science Stream</h4>
              <p className="edu-meta" style={{ fontWeight: '600', color: 'var(--navy)' }}>SR Group of Institutions</p>
              <p className="edu-meta">Year: 2022</p>
            </div>
            <div className="edu-gpa-box" style={{ padding: '10px 16px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div className="edu-gpa-val" style={{ fontSize: '1.3rem' }}>80%</div>
              <div className="edu-gpa-label" style={{ fontSize: '0.75rem' }}>Aggregate Score</div>
            </div>
          </div>

          <div className="education-card school-card" style={{ flex: '1 1 350px', padding: '24px' }}>
            <div className="edu-info">
              <h3 className="edu-degree" style={{ fontSize: '1.2rem' }}>ICSE (Class X)</h3>
              <h4 className="edu-school" style={{ fontSize: '0.95rem', color: 'var(--blue)', marginBottom: '4px' }}>General Curriculum</h4>
              <p className="edu-meta" style={{ fontWeight: '600', color: 'var(--navy)' }}>SR Group of Institutions</p>
              <p className="edu-meta">Year: 2020</p>
            </div>
            <div className="edu-gpa-box" style={{ padding: '10px 16px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div className="edu-gpa-val" style={{ fontSize: '1.3rem' }}>83.5%</div>
              <div className="edu-gpa-label" style={{ fontSize: '0.75rem' }}>Aggregate Score</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Education;
