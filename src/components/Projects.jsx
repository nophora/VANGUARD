import React from 'react';
import { portfolioData } from '../data';
import project1 from '../assets/project-1.png';
import project2 from '../assets/project-2.png';
import project3 from '../assets/project 3.jpg';
import project4 from '../assets/project 4.jpg';
import project5 from '../assets/project 5.jpg';
import project6 from '../assets/project 6.jpg';
import project7 from '../assets/project 7.jpg';
import project8 from '../assets/project 8.png';

const Projects = () => {
  const getProjectImage = (imageName) => {
    switch (imageName) {
      case 'project-1.png': return project1;
      case 'project-2.png': return project2;
      case 'project 3.jpg': return project3;
      case 'project 4.jpg': return project4;
      case 'project 5.jpg': return project5;
      case 'project 6.jpg': return project6;
       case 'project 7.jpg': return project7;
      case 'project 8.png': return project8;
      default: return project1;
    }
  };

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        
        <div className="projects-list">
          {portfolioData.projects.map((project, index) => (
            <div 
              key={index} 
              className={`project-row ${index % 2 !== 0 ? 'row-reverse' : ''} animate-up`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image Column */}
              <div className="project-image-side">
                <div className="project-image-frame">
                  <img src={getProjectImage(project.image)} alt={project.title} className="project-main-img" />
                </div>
              </div>

              {/* Content Column */}
              <div className="project-content-side">
                <p className="featured-label">{project.category}</p>
                <h3 className="project-main-title">{project.title}</h3>
                
                <div className="project-description-box glass">
                  <p>{project.description}</p>
                </div>

                <div className="project-footer">
                  {project.link !== '#' && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-external-link">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2C6.477 2 2 6.477 2 12C2 17.523 6.477 22 12 22C17.523 22 22 17.523 22 12C22 6.477 17.523 2 12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M2 12H22" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M12 2C14.5013 4.73835 15.9228 8.29203 16 12C15.9228 15.708 14.5013 19.2616 12 22C9.49872 19.2616 8.07725 15.708 8 12C8.07725 8.29203 9.49872 4.73835 12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
