import React from 'react';
import { Download, ArrowRight, Mail, Terminal } from 'lucide-react';

const Hero = () => {
  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const navbarHeight = 60; // Shrink state offset
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - navbarHeight;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="hero">
      <div className="hero-dot-grid"></div>
      <div className="container hero-container">
        {/* Left Side Info */}
        <div className="hero-content fade-in">
          <div className="badge-pulse">
            <span className="pulse-dot"></span>
            <span>Available for opportunities</span>
          </div>

          <h1 className="hero-headline">
            Building Scalable <span>Backend Systems</span> with Java & Spring Boot
          </h1>

          <p className="hero-subtext">
            Java Full Stack Developer specializing in constructing high-performance, robust enterprise applications with Spring Boot, optimizing database architectures, and engineering clean web experiences.
          </p>

          <div className="hero-actions">
            <a
              href="/tanish_agarwal_resume.pdf"
              download="Tanish_Agarwal_Resume.pdf"
              className="btn btn-primary"
            >
              <Download size={18} />
              Download Resume
            </a>
            <button onClick={() => handleScrollTo('projects')} className="btn btn-secondary">
              View Projects
              <ArrowRight size={18} />
            </button>
            <button onClick={() => handleScrollTo('contact')} className="btn btn-secondary">
              <Mail size={18} />
              Contact Me
            </button>
          </div>
        </div>

        {/* Right Side Profile Photo Card */}
        <div className="hero-profile-container fade-in delay-2">
          <div className="profile-photo-card">
            <img 
              src="/tanish_profile.png" 
              alt="Tanish Agarwal" 
              className="profile-photo"
            />
            <div className="profile-photo-overlay">
              <span className="profile-location">Pune, Maharashtra, India</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;


