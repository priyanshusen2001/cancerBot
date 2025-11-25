import React from 'react';
import './OrganSites.css';

const OrganSites = ({ organSites }) => {
  return (
    <div className="organ-container">
      <h1 className="organ-title">Key Human Cancers by Organ Site</h1>
      
      <p className="organ-subtitle">
        Malignant tumors vary significantly by site of origin, etiology, prognosis, and treatment protocols.
      </p>

      <div className="organ-grid">
        {organSites.map((site) => (
          <div key={site.site} className="organ-card">
            <h2 className="organ-site-name">{site.site} Cancer</h2>
            <div className="organ-info">
              <p className="organ-info-item">
                <span className="organ-label">Main Cause:</span> {site.main_cause}
              </p>
              <p className="organ-info-item">
                <span className="organ-label">Survival (5-Year):</span> 
                <span className={`survival-value ${site.survival.startsWith('<') ? 'low-survival' : 'high-survival'}`}>
                  {site.survival}
                </span>
              </p>
              <p className="organ-info-item">
                <span className="organ-label">Key Therapies:</span> {site.therapy}
              </p>
              <p className="organ-comment">{site.comment}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrganSites;