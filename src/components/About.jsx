import React from 'react';
import { portfolioData } from '../data';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container about-container animate-up">
        <div className="about-content">
          <h2 className="section-title">About Me</h2>
          <div className="about-text-wrapper">
            <p className="about-bio">
              {portfolioData.aboutBio}
            </p>
            <div className="about-stats">
              <div className="stat-item">
                <span className="stat-number">5+</span>
                <span className="stat-label">Years of Experience</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">20+</span>
                <span className="stat-label">Projects Completed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
