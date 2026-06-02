import React, { useState } from 'react';
import { Github } from './BrandIcons';
import { projects } from '../data/projects';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'spring boot', label: 'Spring Boot' },
    { id: 'angular', label: 'Angular' },
    { id: 'postgresql', label: 'PostgreSQL' },
    { id: 'mysql', label: 'MySQL' }
  ];

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(project => project.cats.includes(activeFilter));

  return (
    <section id="projects" className="section section-dark">
      <div className="container">
        
        {/* Title */}
        <div className="fade-in">
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            An curated collection of enterprise backends, full-stack tools, and web services I have designed and engineered.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="filter-tabs fade-in delay-1">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`filter-tab ${activeFilter === filter.id ? 'active' : ''}`}
              style={{ textTransform: 'capitalize' }}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="projects-grid fade-in delay-2">
          {filteredProjects.map((project) => (
            <article key={project.id} className="project-card">
              
              {/* Card Top Banner */}
              <div className="project-banner">
                {project.emoji}
              </div>

              {/* Card Body */}
              <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.desc}</p>
                
                {/* Tech Tags */}
                <div className="project-tags">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Card Actions */}
                <div className="project-actions">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                    style={{ width: '100%' }}
                  >
                    <Github size={16} />
                    GitHub Repository
                  </a>
                </div>

              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
