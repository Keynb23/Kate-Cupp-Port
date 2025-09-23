// src/components/Footer.jsx
import { FaInstagram, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-content">
        <p className="footer-tagline">
          Reach out if you want to create impactful visual art together.
        </p>
        <div className="footer-links-container">
          <div className="footer-contact-info">
            <p>
              <FaEnvelope className="icon" />
              <span>kate.cuppport@gmail.com</span>
            </p>
            <p className="social-links-title">
              TO SEE MORE OF MY WORK, VISIT MY SOCIALS:
            </p>
          </div>
          <div className="footer-social-links">
            <a 
              href="https://www.instagram.com/katecuppy/" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Instagram Profile"
            >
              <FaInstagram className="social-icon" />
            </a>
            <a 
              href="https://www.linkedin.com/in/kate-cupp/" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedin className="social-icon" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;