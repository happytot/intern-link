// src/pages/Dashboard.jsx

import React, { useState, useEffect } from 'react'; 
import './Dashboard.css';
import { Link } from 'react-router-dom'; 
import { onAuthStateChanged, getAuth } from "firebase/auth"; 

// Get the Firebase auth instance (assuming you export 'auth' from '../firebase')
const auth = getAuth(); 

// --- Mock Data (Full structure added back) ---
const mockInternships = [
    { id: 1, title: 'Junior Frontend Developer', company: 'TechSolutions Inc.', location: 'Remote', status: 'New' },
    { id: 2, title: 'Data Analysis Intern', company: 'DataCorp', location: 'New York, NY', status: 'New' },
    { id: 3, title: 'UX Design Trainee', company: 'CreativeFlow', location: 'San Francisco, CA', status: 'Applied' },
];

const mockApplications = [
    { id: 101, internship: 'Creative Writer', company: 'Blogosphere', status: 'Interview Scheduled', date: '2025-10-01' },
    { id: 102, internship: 'Marketing Assistant', company: 'AdWorks', status: 'Pending', date: '2025-09-15' },
];

const Dashboard = () => {
    const [userName, setUserName] = useState(''); 
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                const name = user.displayName || user.email.split('@')[0];
                setUserName(name);
            } else {
                setUserName('Guest'); 
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []); 

    if (loading) {
        return <div className="dashboard-container">Loading dashboard...</div>;
    }

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <h1>Welcome Back, {userName.split(' ')[0]}!</h1> 
                <p>Ready to manage your journey and find your next role?</p>
            </div>

            {/* 1. PROFILE/SUMMARY SECTION */}
            <section className="dashboard-profile-summary">
                <div className="profile-card">
                    <h3>Your Profile Status</h3>
                    <p>Profile completion: **75%**</p>
                    <Link to="/Profile" className="btn-secondary">Complete Profile / Manage Resume</Link>
                </div>
                <div className="stats-card">
                    <h3>Application Summary</h3>
                    <p>Total Applied: <span>12</span></p>
                    <p>Interviews Scheduled: <span>2</span></p>
                </div>
            </section>
            
            {/* 2. APPLICATION HISTORY SECTION */}
            <section className="dashboard-applications">
                <h2>Application History</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Internship</th>
                            <th>Company</th>
                            <th>Date Applied</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {mockApplications.map(app => (
                            <tr key={app.id} className={`status-${app.status.toLowerCase().replace(/\s/g, '-')}`}>
                                <td>{app.internship}</td>
                                <td>{app.company}</td>
                                <td>{app.date}</td>
                                <td><span className="status-badge">{app.status}</span></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <Link to="/history" className="view-all-link">View All Applications &rarr;</Link>
            </section>

            {/* 3. LISTINGS SECTION (FIX APPLIED HERE) */}
            <section className="dashboard-listings">
                <h2>New Internship Opportunities</h2>
                <div className="listings-grid">
                    {mockInternships.map(job => (
                        <div key={job.id} className="job-card">
                            <h3>{job.title}</h3>
                            <p className="job-company">{job.company}</p>
                            <p className="job-location">{job.location}</p>
                            <span className="job-status">{job.status}</span>
                            
                            {/* 🚨 THE FIX: Change Link to point to the main /listings page */}
                            <Link to="/listings" className="btn-primary">View Details</Link>
                        </div>
                    ))}
                </div>
                {/* Ensure the 'Browse All Listings' link is also correct */}
                <Link to="/listings" className="view-all-link">Browse All Listings &rarr;</Link>
            </section>
        </div>
    );
};

export default Dashboard;