import React, { useState, useEffect } from 'react';
import { portfolioData } from '../data';
import memoji from '../assets/memoji.png';

const Hero = () => {
  const roles = [
    "React Native Developer",
    "Software Engineer",
    "UI/UX Designer",
    "Social Media Marketing"
  ];
  
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [speed, setSpeed] = useState(100);

  useEffect(() => {
    const handleType = () => {
      const currentRole = roles[roleIndex];
      
      if (isDeleting) {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
        setSpeed(50);
      } else {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
        setSpeed(100);
      }

      if (!isDeleting && displayText === currentRole) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    };

    const timer = setTimeout(handleType, speed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, roles, speed]);

  return (
    <section id="home" className="hero">
      <div className="container hero-container">
        <div className="hero-grid">
          {/* Left Column: Memoji */}
          <div className="memoji-wrapper animate-up">
            <div className="memoji-glow"></div>
            <img src={memoji} alt="Siphosethu Nongwe Memoji" className="memoji-img" />
          </div>

          {/* Right Column: Content */}
          <div className="hero-content animate-up" style={{ animationDelay: '0.2s' }}>
            <div className="greeting-annotation">
              <p className="greeting-text">Hello! I Am <span>{portfolioData.name}</span></p>
              <svg className="arrow-svg" viewBox="0 0 100 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 10C30 40 70 40 90 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeDasharray="5 5" />
                <path d="M85 20L90 10L80 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            <p className="hero-title-top">A Designer who</p>
            <h1 className="hero-title-main">
              Judges a book <br />
              by its <span className="highlight-pill">
                cover...
                <svg className="circle-svg" style={{ transform: 'translate(-50%, -50%) rotate(-2deg)' }} viewBox="0 0 200 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 40C10 10 190 10 190 40C190 70 10 70 10 40" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            <p className="hero-subtitle">
              {portfolioData.subIntro}
            </p>

            <div className="typewriter-container">
              I'm a {displayText}
              <span className="typewriter-cursor"></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
