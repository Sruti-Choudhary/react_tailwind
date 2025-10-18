import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPortal from './LoginPortal';
import DashboardHeader from './DashboardHeader';

const DropoutApp: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPortal />} />
        <Route path="/dashboard" element={<DashboardHeader />} />
      </Routes>
    </Router>
  );
};

export default DropoutApp;

