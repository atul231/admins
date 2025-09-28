import React, { useState } from 'react';
import Sidebar from './Sidebar';
import DashboardHeader from './DashboardHeader';
import DashboardOverview from './DashboardOverview';
import UserManagement from './UserManagement';
// Import the new, refactored component
import UserProfilePage from './UserProfilePage'; 
import RequestsPage from './RequestsPage';

const Dashboard = ({ onLogout }) => {
  const [activePage, setActivePage] = useState('dashboard');
  const [selectedUser, setSelectedUser] = useState(null);

  const handleUserSelect = (user) => setSelectedUser(user);
  const handleBackToUsers = () => {
    setSelectedUser(null);
    setActivePage('users'); // Go back to the user list
  };
  
  const renderContent = () => {
    if (selectedUser) {
      // Use the new component here
      return <UserProfilePage user={selectedUser} onBack={handleBackToUsers} />;
    }
    
    switch (activePage) {
      case 'dashboard': 
        return <DashboardOverview />;
      case 'users': 
        return <UserManagement onUserSelect={handleUserSelect} />;
      case 'requests': 
        return <RequestsPage />;
      case 'jobs': 
        return (<><h2>Job Postings</h2><p>Manage and review job postings here.</p></>);
      case 'settings': 
        return (<><h2>Settings</h2><p>Organization settings and preferences.</p></>);
      default: 
        return <DashboardOverview />;
    }
  };
  
  return (
    <div className="dashboard-layout">
      <Sidebar 
        activePage={activePage} 
        setActivePage={setActivePage} 
        onLogout={onLogout} 
        selectedUser={selectedUser}
        setSelectedUser={setSelectedUser}
      />
      <div className="main-content">
        <DashboardHeader />
        <main className="page-content">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;