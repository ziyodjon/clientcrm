import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './components/Layout/DashboardLayout';
import Dashboard from './pages/Dashboard';
import Contacts from './pages/Contacts';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <DashboardLayout searchPlaceholder="Поиск по системе...">
            <Dashboard />
          </DashboardLayout>
        } />
        <Route path="/contacts" element={
          <DashboardLayout searchPlaceholder="Поиск контактов, компаний или сделок...">
            <Contacts />
          </DashboardLayout>
        } />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
