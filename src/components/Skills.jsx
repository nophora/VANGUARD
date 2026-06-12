import React from 'react';
import { portfolioData } from '../data';
import illustration from '../assets/illustration.png';

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <div className="container">
        {/* Header from Screenshot */}
        <div className="skills-header animate-up">
          <h2 className="skills-main-title">I'm currently looking to join a cross-functional team</h2>
          <p className="skills-subtitle">that values improving people's lives through accessible design</p>
        </div>

        {/* Central Illustration */}
        <div className="illustration-container animate-up">
          <img src={illustration} alt="Skills Illustration" className="skills-illustration" />
        </div>

        {/* Technical Stack */}
        <div className="tech-stack-container animate-up">
          <h3 className="sub-section-title">Technical Stack</h3>
          <div className="tech-grid">
            {portfolioData.skills.map((skill, index) => (
              <div key={index} className="tech-tag-large">
                {skill}
              </div>
            ))}
          </div>
        </div>

        {/* Marketing Skills Breakdown */}
        <div className="marketing-skills-container animate-up">
          <h3 className="sub-section-title">Modern Social Media Marketing</h3>
          <div className="marketing-grid">
            {portfolioData.marketingSkills.map((item, index) => (
              <div key={index} className="marketing-card glass">
                <h4 className="marketing-category">{item.category}</h4>
                <p className="marketing-desc">{item.description}</p>
                <ul className="marketing-details">
                  {item.details.map((detail, dIndex) => (
                    <li key={dIndex}>{detail}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
