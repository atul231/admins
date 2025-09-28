import React from 'react';

const DashboardHeader = () => {
  return (
    <header className="dashboard-header">
      <div className="search-bar">
        <input type="text" placeholder="Search..." />
      </div>
      <div className="header-actions">
        <button className="notifications-btn">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
        </button>
      </div>
      <div className="header-profile">
        <div className="profile-avatar"></div>
        <span>Anya Verma</span>
      </div>
    </header>
  );
};

export default DashboardHeader;