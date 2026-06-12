import React from 'react';
import { portfolioData } from '../data';
import card1 from '../assets/card-1.png';
import card2 from '../assets/card-2.png';
import card3 from '../assets/card-3.png';
import card4 from '../assets/card-4.png';
import sintrexLogo from '../assets/sintrex.png';
import awardImg from '../assets/award.jpeg';

const Experience = () => {
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'card-1.png': return card1;
      case 'card-2.png': return card2;
      case 'card-3.png': return card3;
      case 'card-4.png': return card4;
      default: return card1;
    }
  };

  const workExp = portfolioData.experience.filter(exp => !exp.isAward);
  const awards = portfolioData.experience.filter(exp => exp.isAward);

  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <h2 className="section-title">Work Experience</h2>
        
        {/* Main Work Experience Grid */}
        <div className="experience-grid">
          {workExp.map((exp, index) => (
            <div key={index} className="exp-card-new animate-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="exp-card-content">
                <div className="exp-card-left">
                  <div className="exp-icon-wrapper">
                    <img src={getIcon(exp.icon)} alt={exp.company} className="exp-icon" />
                  </div>
                </div>
                <div className="exp-card-right">
                  <h3 className="exp-card-title">{exp.company}</h3>
                  <p className="exp-card-desc">{exp.description}</p>
                  <a href="#" className="learn-more-link">LEARN MORE &rarr;</a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Awards Section */}
        {awards.length > 0 && (
          <div className="awards-container animate-up" style={{ animationDelay: '0.4s' }}>
            <h2 className="section-title awards-title">Awards & Recognition</h2>
            {awards.map((award, index) => (
              <div key={index} className="award-card-large">
                <div className="award-header">
                  <img src={sintrexLogo} alt="Sintrex" className="company-logo-small" />
                  <span className="award-badge">AWARD RECIPIENT</span>
                </div>
                <div className="award-body">
                  <div className="award-info">
                    <h3 className="award-title">{award.company} - {award.role}</h3>
                    <p className="award-description">{award.description}</p>
                  </div>
                  <div className="award-image-wrapper">
                    <img src={awardImg} alt="Recognition Award" className="award-main-img" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Experience;
