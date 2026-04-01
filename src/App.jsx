import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/public/Navbar';
import Footer from './components/public/Footer';
import Home from './pages/public/Home';
import Book from './pages/public/Book';
import Records from './pages/public/Records';
import Login from './pages/admin/Login';
import DashboardLayout from './components/admin/DashboardLayout';
import Overview from './pages/admin/Overview';
import Appointments from './pages/admin/Appointments';
import Patients from './pages/admin/Patients';
import Analytics from './pages/admin/Analytics';
import Prescriptions from './pages/admin/Prescriptions';
import ScrollToHash from './components/public/ScrollToHash';

// Mock Protected Route Component
const ProtectedRoute = ({ children }) => {
  const isAuthenticated = localStorage.getItem('isDoctorAuthenticated') === 'true';
  return isAuthenticated ? children : <Navigate to="/login" />;
};

function App() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    // Initial data load or empty state
    const saved = localStorage.getItem('appointments');
    if (saved) setAppointments(JSON.parse(saved));
  }, []);

  return (
    <Router>
      <ScrollToHash />
      <div className="app-container">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<><Navbar /><Home /><Footer /></>} />
          <Route path="/book" element={<><Navbar /><Book /><Footer /></>} />
          <Route path="/records" element={<><Navbar /><Records /><Footer /></>} />
          <Route path="/login" element={<Login />} />

          {/* Admin Routes with Sidebar */}
          <Route 
            path="/admin/*" 
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Routes>
                    <Route index element={<Overview />} />
                    <Route path="appointments" element={<Appointments />} />
                    <Route path="patients" element={<Patients />} />
                    <Route path="prescriptions" element={<Prescriptions />} />
                    <Route path="analytics" element={<Analytics />} />
                  </Routes>
                </DashboardLayout>
              </ProtectedRoute>
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
