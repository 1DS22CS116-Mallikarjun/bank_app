import React, { useState, useEffect } from 'react';
import './App.css';
import NavBar from './components/NavBar';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import Services from './components/Services';
import LoanDetails from './components/LoanDetails';
import CreateLoanUser from './components/CreateLoanUser';
import GenerateReports from './components/GenerateReports';
import ViewApplications from './components/ViewApplications';
import Profile from './components/Profile';

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [userName, setUserName] = useState('DEVARAJ');

  // MetaMask detection and error handling
  useEffect(() => {
    if (typeof window.ethereum !== 'undefined' && typeof window.ethereum.request === 'function') {
      const originalRequest = window.ethereum.request;
      window.ethereum.request = async (args) => {
        if (args.method === 'eth_requestAccounts' || args.method === 'eth_accounts') {
          console.log('MetaMask connection request intercepted - not required for this app');
          return [];
        }
        return originalRequest.call(window.ethereum, args);
      };
    }
  }, []);

  const handleLogin = (username) => {
    setLoggedIn(true);
    setUserName(username || 'DEVARAJ');
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setCurrentPage('dashboard');
  };

  const handleNavigation = (page) => {
    setCurrentPage(page);
  };

  const renderCurrentPage = () => {
    switch(currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={handleNavigation} />;
      case 'services':
        return <Services onBack={() => handleNavigation('dashboard')} />;
      case 'loan-details':
        return <LoanDetails onBack={() => handleNavigation('dashboard')} />;
      case 'create-loan':
        return <CreateLoanUser onBack={() => handleNavigation('dashboard')} />;
      case 'reports':
        return <GenerateReports onBack={() => handleNavigation('dashboard')} />;
      case 'view-applications':
        return <ViewApplications onBack={() => handleNavigation('dashboard')} />;
      case 'profile':
        return <Profile userName={userName} />;
      default:
        return <Dashboard onNavigate={handleNavigation} />;
    }
  };

  if (!loggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      <NavBar onLogout={handleLogout} userName={userName} onNavigate={handleNavigation} />
      <main className="main-content">
        {renderCurrentPage()}
      </main>
    </div>
  );
}

export default App;
