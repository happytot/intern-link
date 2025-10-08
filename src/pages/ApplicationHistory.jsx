// src/pages/ApplicationHistory.jsx

import React from 'react';
import './ApplicationHistory.css';
import { Link } from 'react-router-dom';

// --- Mock Application Data ---
const mockApplications = [
    { id: 101, internship: 'Creative Writer', company: 'Blogosphere', status: 'Interview Scheduled', date: '2025-10-01' },
    { id: 102, internship: 'Marketing Assistant', company: 'AdWorks', status: 'Pending', date: '2025-09-15' },
    { id: 103, internship: 'Full Stack Intern', company: 'CodeForge', status: 'Reviewed', date: '2025-09-05' },
    { id: 104, internship: 'HR Trainee', company: 'PeopleFirst', status: 'Rejected', date: '2025-08-20' },
    { id: 105, internship: 'Product Designer', company: 'NextGen', status: 'Accepted', date: '2025-07-25' },
];

const ApplicationHistory = () => {
    return (
        <div className="history-container">
            <h1>📜 Your Application History</h1>
            <p className="history-summary">
                You have applied to **{mockApplications.length}** positions. Keep tracking your progress!
            </p>

            <div className="history-table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th>Internship Title</th>
                            <th>Company</th>
                            <th>Date Applied</th>
                            <th>Status</th>
                            <th>Details</th>
                        </tr>
                    </thead>
                    <tbody>
                        {mockApplications.map(app => (
                            // Class name used for row styling based on status
                            <tr key={app.id} className={`status-row-${app.status.toLowerCase().replace(/\s/g, '-')}`}>
                                <td>{app.internship}</td>
                                <td>{app.company}</td>
                                <td>{app.date}</td>
                                <td>
                                    {/* Class name used for badge styling */}
                                    <span className={`status-badge status-${app.status.toLowerCase().replace(/\s/g, '-')}`}>
                                        {app.status}
                                    </span>
                                </td>
                                <td>
                                    {/* 🚨 CORRECTED LINK: Points to the static /listings page */}
                                    <Link to="/listings" className="view-link">View Job</Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="history-stats">
                <p>Accepted: **{mockApplications.filter(a => a.status === 'Accepted').length}**</p>
                <p>Pending Review: **{mockApplications.filter(a => a.status === 'Pending').length}**</p>
            </div>
        </div>
    );
};

export default ApplicationHistory;