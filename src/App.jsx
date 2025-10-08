// src/App.jsx (Updated to include all Intern Portal routes and layout)

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom'; 

// Import your components
import Header from './components/Header';
import Footer from './components/Footer'; // Used for public pages only

// 🚨 NEW IMPORTS FOR LOGGED-IN PAGES
import InternNav from './components/InternNav';
import AuthPage from './components/AuthPage'; 
import LandingPage from './pages/LandingPage'; 
import Dashboard from './pages/Dashboard'; 
import Listings from './pages/Listings'; 
import ApplicationHistory from './pages/ApplicationHistory'; // 🚨 NEW
import Profile from './pages/Profile'; // Import the new component

function App() {
  
  // 🚨 REINSTATED: A simple layout wrapper for logged-in users 
  // This ensures all intern pages get the Header AND the InternNav
  const InternLayout = ({ children }) => (
    <>
      <Header />
      <InternNav /> 
      <main>{children}</main>
      {/* Note: We typically don't include the Footer on internally navigable pages */}
    </>
  );

  return (
    <BrowserRouter>
      <Routes>
        
        {/* Route 1: Landing Page (Public) - Uses Header/Footer */}
        <Route 
          path="/" 
          element={<><Header /><LandingPage /><Footer /></>} 
        />
        
        {/* Route 2: Authentication Page (Public) - Standalone */}
        <Route 
          path="/auth" 
          element={<AuthPage />} 
        />
        
        {/* --- Logged-in Intern Routes (Using InternLayout) --- */}
        
        {/* Route 3: Intern Dashboard/Homepage */}
        <Route 
          path="/home" 
          // 🚨 CHANGE: Use InternLayout instead of Header/Footer
          element={<InternLayout><Dashboard /></InternLayout>} 
        />

        {/* Route 4: Listings Page */}
        <Route 
          path="/listings" 
          // 🚨 CHANGE: Use InternLayout instead of Header/Footer
          element={<InternLayout><Listings /></InternLayout>} 
        />


        {/* 🚨 NEW ROUTE 6: Application History Page */}
        <Route 
          path="/history" 
          element={<InternLayout><ApplicationHistory /></InternLayout>} 
        />

        {/* Optional: Add a catch-all route for 404 later */}
        
         <Route path="/" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} /> {/* The new route */}
        {/* Other routes like /internship/:id, /history, /listings */}

      </Routes>
    </BrowserRouter>
  );
}

export default App;