import React, { useState } from 'react';
import { skills } from '../data/skills';

const Skills = () => {
  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'languages_frontend', label: 'Languages & Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'database_cloud', label: 'Database & Cloud' },
    { id: 'build_testing', label: 'Build & Testing' },
    { id: 'core_concepts', label: 'Core Concepts' }
  ];

  const filteredSkills = activeTab === 'all' 
    ? skills 
    : skills.filter(skill => skill.cat === activeTab);

  return (
    <section id="skills" className="section section-dark">
      <div className="container">
        
        {/* Title */}
        <div className="fade-in">
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">
            A comprehensive overview of the programming languages, framework stacks, databases, development tools, and testing methodologies I employ.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="filter-tabs fade-in delay-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`filter-tab ${activeTab === tab.id ? 'active' : ''}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="skills-grid fade-in delay-2">
          {filteredSkills.map((skill, index) => (
            <div key={skill.name} className="skill-chip">
              <div 
                className="skill-icon-box" 
                style={{ backgroundColor: skill.color }}
              >
                {skill.code}
              </div>
              <span className="skill-name">{skill.name}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
