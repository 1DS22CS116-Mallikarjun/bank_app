import React, { useState } from 'react';
import './Dashboard.css';

const Dashboard = ({ onNavigate }) => {
  const [searchValue, setSearchValue] = useState('');
  const [searchResults, setSearchResults] = useState([]); // Add this state

  // Mock data for dashboard
  const stats = [
    // Removed all cards as requested
  ];

  const quickActions = [
    {
      title: 'Create Loan',
      description: 'Start a new loan application',
      icon: '📝',
      action: () => onNavigate('create-loan'),
      color: '#2a5298'
    },
    {
      title: 'View Applications',
      description: 'View and manage all loan applications',
      icon: '📋',
      action: () => onNavigate('view-applications'),
      color: '#28a745'
    },
    // Removed "View Services" action as requested
    {
      title: 'Generate Reports',
      description: 'Create and download reports',
      icon: '📊',
      action: () => onNavigate('reports'),
      color: '#17a2b8'
    }
  ];

  // Removed recentActivities as requested
  // const recentActivities = [ ... ];

  const handleSearch = () => {
    if (!searchValue.trim()) {
      setSearchResults([]);
      return;
    }

    const query = searchValue.toLowerCase();

    // Search in stats
    const statMatches = stats.filter(
      stat =>
        stat.title.toLowerCase().includes(query) ||
        stat.value.toLowerCase().includes(query) ||
        stat.icon.toLowerCase().includes(query)
    ).map(stat => ({ type: 'Stat', ...stat }));

    // Search in quickActions
    const actionMatches = quickActions.filter(
      action =>
        action.title.toLowerCase().includes(query) ||
        action.description.toLowerCase().includes(query) ||
        action.icon.toLowerCase().includes(query)
    ).map(action => ({ type: 'Quick Action', ...action }));

    // No recentActivities search since removed
    // const activityMatches = ...

    // Combine all results
    const results = [...statMatches, ...actionMatches];

    setSearchResults(results);
  };

  const handleClear = () => {
    setSearchValue('');
    setSearchResults([]);
  };

  // Removed getActivityIcon and getActivityColor since recentActivities is removed

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Welcome to  Bank</h1>
        <p>Manage your banking operations efficiently</p>
      </div>

      {/* Statistics Cards */}
      <div className="stats-grid">
        {/* All stat cards removed as per request */}
      </div>

      {/* Search Section */}
      <div className="search-section">
        <div className="search-container" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <input
            type="text"
            className="search-input"
            placeholder="Search with Aadhar Number or Voter ID..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button
            type="button" // Prevent form submission
            className="search-button"
            onClick={handleSearch}
          >
            🔍 Search
          </button>
          <button
            type="button"
            className="clear-button"
            onClick={handleClear}
          >
            Clear
          </button>
        </div>
        {/* Universal Search Results */}
        {searchResults.length > 0 && (
          <div className="search-results" style={{ marginTop: '16px', background: '#f9f9f9', borderRadius: '8px', padding: '12px' }}>
            <h4>Search Results:</h4>
            <ul>
              {searchResults.map((result, idx) => (
                <li key={idx}>
                  <strong>{result.type}:</strong>{' '}
                  {result.title || result.message} {result.value ? `(${result.value})` : ''}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="quick-actions-section">
        <h2>Quick Actions</h2>
        <div className="actions-grid">
          {quickActions.map((action, index) => (
            <div 
              key={index} 
              className="action-card"
              onClick={action.action}
              style={{ borderLeftColor: action.color }}
            >
              <div className="action-icon" style={{ color: action.color }}>
                {action.icon}
              </div>
              <div className="action-content">
                <h3>{action.title}</h3>
                <p>{action.description}</p>
              </div>
              <div className="action-arrow">→</div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activities removed as per request */}

      {/* Additional Info Cards */}
      {/* Removed Bank Performance and This Month's Goals cards as requested */}
    </div>
  );
};

export default Dashboard;