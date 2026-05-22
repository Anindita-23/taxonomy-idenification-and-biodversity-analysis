import React from 'react';
import './Navbar.css';

const Navbar = ({ onViewBiodiversity, onNavigate }) => {
  const handleNavClick = (page, e) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(page);
    }
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate('home');
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo" onClick={handleLogoClick} style={{ cursor: 'pointer' }}>
          <div className="logo-container">
            <img src="Designer.png" alt="EDNA Logo" className="logo-image" />
            <div className="logo-text">
              <h2>Genomic Analysis Platform</h2>
              <span className="nav-subtitle">Environmental DNA • Taxonomic Classification</span>
            </div>
          </div>
        </div>
        <div className="nav-links">
          <a href="#analysis" onClick={(e) => handleNavClick('analysis', e)}>Analysis</a>
          <a href="#database" onClick={(e) => handleNavClick('database', e)}>Database</a>
          <a href="#protocols" onClick={(e) => handleNavClick('protocols', e)}>Protocols</a>
          <a href="#documentation" onClick={(e) => handleNavClick('documentation', e)}>Documentation</a>
          {onViewBiodiversity && (
            <button 
              onClick={onViewBiodiversity}
              className="biodiversity-button"
            >
              🌍 Biodiversity Explorer
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;