import React from 'react';
import './PreventionAndScreening.css';

const PreventionAndScreening = ({ prevention }) => {
  return (
    <div className="prevention-container">
      <h1 className="prevention-title">Proven Prevention & Screening Strategies</h1>
      
      <p className="prevention-subtitle">
        Interventions focus on eliminating risk factors (primary prevention) or detecting disease early (secondary prevention) when treatment is most effective.
      </p>

      <div className="prevention-grid">
        {prevention.map((item) => (
          <div key={item.title} className="prevention-card">
            <h2 className="prevention-item-title">{item.title}</h2>
            <p className="prevention-description">{item.description}</p>
            <div className="effectiveness-box">
              <p className="effectiveness-label">Impact: <span className="effectiveness-text">{item.effectiveness}</span></p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PreventionAndScreening;