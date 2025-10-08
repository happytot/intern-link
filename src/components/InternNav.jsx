// src/components/InternNav.jsx

import React from 'react';
import { NavLink } from 'react-router-dom'; // Use NavLink for active styling
import './InternNav.css'; // We will create this CSS file

const InternNav = () => {
    return (
        <nav className="intern-nav">
            <div className="nav-links-container">
                <NavLink 
                    to="/home" 
                    className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                >
                    🏠 Dashboard
                </NavLink>
                
                <NavLink 
                    to="/listings" 
                    className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                >
                    💼 Listings
                </NavLink>
                
                <NavLink 
                    to="/profile" 
                    className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                >
                    👤 Profile
                </NavLink>
                
                <NavLink 
                    to="/history" 
                    className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                >
                    📜 Status History
                </NavLink>
            </div>
            {/* Future: Add a search bar or a logout button here */}
        </nav>
    );
};

export default InternNav;