import React from 'react';

const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <i className="fas fa-seedling" aria-hidden="true"></i>
              <span>Skill Bloom</span>
            </div>
            <p className="footer-description">
              Empowering personal growth through accessible learning
            </p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#featured-courses">Featured Courses</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="contact-info">
              <p>
                <i className="fas fa-envelope" aria-hidden="true"></i> 
                info@skillbloom.com
              </p>
              <p>
                <i className="fas fa-phone" aria-hidden="true"></i> 
                +1 (555) 123-4567
              </p>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 Skill Bloom. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;