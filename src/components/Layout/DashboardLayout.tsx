import React from 'react';
import Sidebar from '../Sidebar/Sidebar';
import Topbar from '../Topbar/Topbar';

const DashboardLayout = ({ children, searchPlaceholder }) => {
  return (
    <div className="d-flex" style={{ minHeight: '100vh', backgroundColor: 'var(--bg-main)' }}>
      <Sidebar />
      <div className="flex-grow-1" style={{ marginLeft: '280px' }}>
        <Topbar searchPlaceholder={searchPlaceholder} />
        <main className="p-4" style={{ backgroundColor: 'var(--bg-main)' }}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
