import React from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css';

const NotFound = () => {
  return (
    <div className="not-found">
      <div className="not-found-container">
        <div className="error-animation">
          <div className="error-number">404</div>
          <div className="error-text">Page Not Found</div>
        </div>
        
        <div className="error-message">
          <h2>Oops! The page you're looking for doesn't exist.</h2>
          <p>It might have been moved, deleted, or you entered the wrong URL.</p>
        </div>
        
        <div className="error-actions">
          <Link to="/" className="btn-home">
            <span>🏠</span>
            Go Home
          </Link>
          <Link to="/contact" className="btn-contact">
            <span>📧</span>
            Contact Me
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;