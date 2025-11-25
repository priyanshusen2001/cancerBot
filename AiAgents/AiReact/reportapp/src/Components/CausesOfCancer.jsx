import React from 'react';
import './CauseOfCancer.css';

const CausesOfCancer = ({ causes }) => {
  return (
    <div className="causes-container">
      <h1 className="causes-title">Key Etiological Factors & Mechanisms</h1>
      
      <p className="causes-subtitle">
        Cancer development is a multi-step process driven by environmental and genetic factors. Identifying and controlling these factors is central to primary prevention.
      </p>
      
      <div className="causes-list">
        {causes.map((cause) => (
          <div key={cause.title} className="cause-card">
            <div className="cause-header">
              <h2 className="cause-title">{cause.title}</h2>
              <span className="cause-impact">{cause.impact}</span>
            </div>
            <p className="cause-statistic">{cause.key_statistic}</p>
            <p className="cause-details">{cause.details}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CausesOfCancer;