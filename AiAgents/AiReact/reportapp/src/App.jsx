import React, { useState } from 'react';
import Navbar from './Components/Navbar';
import Dashboard from './Components/Dashboard';
import CausesOfCancer from './Components/CausesOfCancer';
import PreventionAndScreening from './Components/PreventionAndScreening';
import OrganSites from './Components/OrganSites';
import Footer from './Components/Footer';
import { reportData } from './data/reportData';

const App = () => {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const handleNavigation = (page) => {
    setCurrentPage(page);
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'causes':
        return <CausesOfCancer causes={reportData.causes} />;
      case 'prevention':
        return <PreventionAndScreening prevention={reportData.prevention} />;
      case 'organ-sites':
        return <OrganSites organSites={reportData.organSites} />;
      case 'dashboard':
      default:
        return <Dashboard 
          globalStats={reportData.globalStats} 
          topCancers={reportData.topCancers} 
        />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <Navbar currentPage={currentPage} onNavigate={handleNavigation} />

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="bg-white shadow-2xl rounded-xl">
          {renderContent()}
        </div>
        
        <Footer />
      </main>
    </div>
  );
};

export default App;