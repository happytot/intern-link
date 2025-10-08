// src/pages/LandingPage.jsx

import React from 'react';
import './LandingPage.css'; 
import { Link } from 'react-router-dom'; // 👈 Correctly imported Link

function LandingPage() {
    return (
        <div className="main-content-wrapper">
            <div className="main-container">
                {/* The Hero Section Content */}
                <section className="hero-section">
                    <h1>Find the right internship. Build the right future.</h1>
                    <div className="buttons">
                        
                        {/* 🚨 Uses <Link> with the correct route path /auth */}
                        <Link to="/auth?user=student" className="btn student-btn">
                            Join as a Student
                        </Link>

                        <Link to="/auth?user=company" className="btn company-btn">
                            Join as a Company
                        </Link>
                    </div>
                    <p className="description">
                        InternLink bridges the gap between students and companies—helping you land the right internship, gain real-world skills, and launch your future
                    </p>
                </section>

                {/* The How It Works Section Content */}
                <section className="how-it-works">
                    <h2>How it works</h2>
                    <div className="steps-container">
                        {/* Note: Image paths should generally start with / for the public folder */}
                        <div className="step-card">
                            <img src="/src/assets/signin.png" alt="Sign in icon" />
                            <h3>Sign in</h3>
                            <p>1</p>
                        </div>
                        <div className="step-card">
                            <img src="/src/assets/connect.png" alt="Connect icon" />
                            <h3>Connect</h3>
                            <p>2</p>
                        </div>
                        <div className="step-card">
                            <img src="/src/assets/start.png" alt="Start icon" />
                            <h3>Start</h3>
                            <p>3</p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}

export default LandingPage;