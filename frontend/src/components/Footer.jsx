import React from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';

const Footer = ({ year = 2026 }) => (
  <footer className="footer">
    <div className="footer-content">
      <p>&copy; {year} Q.Lab. Building the future of community innovation.</p>
      <div className="footer-links">
        <Link to="/privacy">Privacy</Link>
        <Link to="/terms">Terms</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </div>
  </footer>
);

Footer.propTypes = {
  year: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
};

export default Footer;
