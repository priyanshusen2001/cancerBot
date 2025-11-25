import React from 'react';
import CancerAwarenessAI from './CancerAwarenessAI';
import './Navbar.css';

const Navbar = ({ currentPage, onNavigate }) => {
  const pages = ['dashboard', 'causes', 'prevention', 'organ-sites'];

  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-content">
            <div className="navbar-title">
              <span>World Cancer Report</span>
            </div>

            <div className="navbar-links">
              {pages.map((page) => (
                <button
                  key={page}
                  onClick={() => onNavigate(page)}
                  className={`navbar-btn ${currentPage === page ? 'active' : ''}`}
                >
                  {page.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>
      
      {/* AI Cancer Awareness Component */}
      <CancerAwarenessAI />
    </>
  );
};

export default Navbar;