// src/pages/Listings.jsx

import React, { useState } from 'react';
import JobModal from '../components/JobModal'; // 🚨 1. IMPORT THE MODAL
import './Listings.css'; 

// --- Mock Data (MUST include detail properties for the Modal) ---
const allInternships = [
    { 
        id: 1, 
        title: 'Junior Frontend Developer', 
        company: 'TechSolutions Inc.', 
        location: 'Remote', 
        field: 'Technology', 
        type: 'Full-time',
        description: 'Build and maintain user interfaces using React and modern CSS.',
        responsibilities: ['Develop new features.', 'Perform code reviews.'],
        requirements: ['React proficiency', 'JavaScript (ES6+)']
    },
    { 
        id: 2, 
        title: 'Data Analysis Intern', 
        company: 'DataCorp', 
        location: 'New York, NY', 
        field: 'Data Science', 
        type: 'Part-time',
        description: 'Assist the data science team in cleaning and analyzing datasets.',
        responsibilities: ['Clean raw data.', 'Develop analytical reports.'],
        requirements: ['Python/R', 'SQL knowledge']
    },
    { 
        id: 3, 
        title: 'UX Design Trainee', 
        company: 'CreativeFlow', 
        location: 'San Francisco, CA', 
        field: 'Design', 
        type: 'Full-time',
        description: 'Help design user experiences for web and mobile applications.',
        responsibilities: ['Create wireframes.', 'Conduct user testing.'],
        requirements: ['Figma experience', 'Design portfolio']
    },
    { id: 4, title: 'Social Media Marketing', company: 'AdWorks Agency', location: 'Remote', field: 'Marketing', type: 'Part-time', description: 'Manage social media campaigns.', responsibilities: ['Post daily content.'], requirements: ['Knowledge of major platforms'] },
    { id: 5, title: 'Financial Analyst Intern', company: 'FinancePro', location: 'Chicago, IL', field: 'Finance', type: 'Full-time', description: 'Support the financial planning team.', responsibilities: ['Analyze market data.', 'Prepare budgets.'], requirements: ['Excel proficiency', 'Finance degree in progress'] },
];

const Listings = () => { 
    const [searchTerm, setSearchTerm] = useState('');
    const [filterField, setFilterField] = useState('All');

    // 🚨 2. ADD STATE TO CONTROL THE MODAL
    const [selectedJob, setSelectedJob] = useState(null); 

    // HANDLER TO OPEN THE MODAL
    const openJobDetailModal = (jobData) => {
        setSelectedJob(jobData);
    };

    // Logic to filter the mock data remains the same...
    const filteredInternships = allInternships.filter(job => {
        const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              job.company.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesField = filterField === 'All' || job.field === filterField;
        return matchesSearch && matchesField;
    });

    const uniqueFields = ['All', ...new Set(allInternships.map(job => job.field))];

    return (
        <div className="listings-container">
            <h1>Browse Internship Opportunities</h1>
            
            {/* Search and Filter Bar */}
            <div className="search-filter-bar">
                <input
                    type="text"
                    placeholder="Search by title or company..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                />
                <select
                    value={filterField}
                    onChange={(e) => setFilterField(e.target.value)}
                    className="filter-select"
                >
                    {uniqueFields.map(field => (
                        <option key={field} value={field}>{field}</option>
                    ))}
                </select>
            </div>

            {/* Internship Results Grid */}
            <div className="internship-results">
                {filteredInternships.length > 0 ? (
                    filteredInternships.map(job => (
                        <div key={job.id} className="listing-card">
                            <h2 className="job-title">{job.title}</h2>
                            <p className="job-company">{job.company}</p>
                            <p className="job-meta">
                                <span>{job.location}</span> | 
                                <span className="job-type">{job.type}</span> | 
                                <span className="job-field">{job.field}</span>
                            </p>
                            
                            {/* 🚨 3. THE FIX: Replace <Link> with <button> and call the modal handler */}
                            <button 
                                onClick={() => openJobDetailModal(job)} 
                                className="btn-details"
                            >
                                View Details
                            </button>
                        </div>
                    ))
                ) : (
                    <p className="no-results">No internships found matching your criteria.</p>
                )}
            </div>

            {/* 🚨 4. MODAL RENDERING */}
            {/* Only renders when selectedJob is NOT null, and closes when onClose is called */}
            <JobModal 
                job={selectedJob} 
                onClose={() => setSelectedJob(null)} 
            />
        </div>
    );
};

export default Listings;