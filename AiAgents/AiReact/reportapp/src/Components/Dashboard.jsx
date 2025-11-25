import React from 'react';
import './Dashboard.css';

const Dashboard = ({ globalStats, topCancers }) => {
  return (
    <div className="dashboard">
      <h1 className="dashboard-title">Global Cancer Burden (Year 2000 & Projections)</h1>
      
      <p className="dashboard-subtitle">
        The global burden of cancer continues to increase, with significant morbidity and mortality experienced worldwide. This section highlights key statistics and the most prevalent cancer types.
      </p>

      <div className="stats-grid">
        {globalStats.map((stat) => (
          <div key={stat.label} className={`stat-card ${stat.color}`}>
            <p className="stat-value">{stat.value}</p>
            <p className="stat-label">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="top-cancers-container">
        <h2 className="top-cancers-title">Top Cancers Worldwide (Incidence & Mortality)</h2>
        <div className="cancers-grid">
          {topCancers.map((cancer, index) => (
            <div key={cancer.site} className="cancer-card">
              <h3 className="cancer-site">
                {index + 1}. {cancer.site}
              </h3>
              <p className="cancer-stats">
                <span className="stat-label-inline">Incidence:</span> {cancer.incidence} | 
                <span className="stat-label-inline"> Mortality:</span> {cancer.mortality}
              </p>
              <p className="cancer-comment">{cancer.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;