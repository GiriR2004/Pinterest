import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';

// Placeholder for other pages
const PlaceholderPage = ({ pageName }) => (
  <div className="flex-1 flex items-center justify-center bg-gray-100 md:ml-16">
    <h1 className="text-4xl font-bold text-gray-700">{pageName} Page</h1>
  </div>
);

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'search':
        return <PlaceholderPage pageName="Search" />;
      case 'create':
        return <PlaceholderPage pageName="Create" />;
      case 'notifications':
        return <PlaceholderPage pageName="Notifications" />;
      case 'messages':
        return <PlaceholderPage pageName="Messages" />;
      case 'profile':
        return <PlaceholderPage pageName="Profile" />;
      case 'settings':
        return <PlaceholderPage pageName="Settings" />;
      case 'help':
        return <PlaceholderPage pageName="Help" />;
        
      default:
        return <Home />;
    }
  };

  return (
    <div className="flex h-screen font-sans">
      {/* Use Navbar instead of Sidebar */}
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
      {renderPage()}
    </div>
  );
};

export default App;
