import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <div className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Welcome to My
              <span className="gradient-text"> Digital Space</span>
            </h1>
            <p className="hero-subtitle">
              I'm a passionate developer creating amazing web experiences
            </p>
            <div className="hero-buttons">
              <button className="btn-primary">View My Work</button>
              <button className="btn-secondary">Get In Touch</button>
            </div>
          </div>
          <div className="hero-image">
            <div className="floating-card">
              <div className="card-content">
                <div className="code-snippet">
                  <div className="code-line">
                    <span className="code-keyword">const</span>
                    <span className="code-variable"> developer</span>
                    <span className="code-operator"> = </span>
                    <span className="code-string">"creative"</span>
                  </div>
                  <div className="code-line">
                    <span className="code-keyword">function</span>
                    <span className="code-function"> buildAmazing</span>
                    <span className="code-bracket">()</span>
                  </div>
                  <div className="code-line">
                    <span className="code-return">return</span>
                    <span className="code-string"> "success"</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="features-section">
        <div className="container">
          <h2 className="section-title">What I Do</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🚀</div>
              <h3>Frontend Development</h3>
              <p>Creating beautiful and responsive user interfaces with modern technologies</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚙️</div>
              <h3>Backend Development</h3>
              <p>Building robust and scalable server-side applications and APIs</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Mobile Development</h3>
              <p>Developing cross-platform mobile applications for iOS and Android</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;