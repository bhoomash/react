import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about">
      <div className="about-container">
        <div className="about-header">
          <h1 className="about-title">About Me</h1>
          <p className="about-subtitle">Passionate Developer & Creative Thinker</p>
        </div>
        
        <div className="about-content">
          <div className="about-text">
            <div className="text-section">
              <h2>Who I Am</h2>
              <p>
                I'm a dedicated full-stack developer with a passion for creating 
                innovative digital solutions. With expertise in modern web technologies, 
                I love turning complex problems into simple, beautiful designs.
              </p>
            </div>
            
            <div className="text-section">
              <h2>My Journey</h2>
              <p>
                Started my coding journey 3 years ago and have been constantly 
                learning and evolving. I believe in writing clean, efficient code 
                and staying updated with the latest industry trends.
              </p>
            </div>
          </div>
          
          <div className="skills-section">
            <h2>Skills & Technologies</h2>
            <div className="skills-grid">
              <div className="skill-category">
                <h3>Frontend</h3>
                <div className="skills-tags">
                  <span className="skill-tag">React</span>
                  <span className="skill-tag">JavaScript</span>
                  <span className="skill-tag">HTML/CSS</span>
                  <span className="skill-tag">TypeScript</span>
                </div>
              </div>
              
              <div className="skill-category">
                <h3>Backend</h3>
                <div className="skills-tags">
                  <span className="skill-tag">Node.js</span>
                  <span className="skill-tag">Python</span>
                  <span className="skill-tag">MongoDB</span>
                  <span className="skill-tag">Express</span>
                </div>
              </div>
              
              <div className="skill-category">
                <h3>Tools</h3>
                <div className="skills-tags">
                  <span className="skill-tag">Git</span>
                  <span className="skill-tag">VS Code</span>
                  <span className="skill-tag">Docker</span>
                  <span className="skill-tag">AWS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;