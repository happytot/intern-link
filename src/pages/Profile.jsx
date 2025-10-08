// src/pages/Profile.jsx

import React, { useState, useEffect } from 'react';
import './Profile.css';
import { getAuth } from "firebase/auth";
import { doc, getDoc, setDoc, getFirestore } from "firebase/firestore";
// import { FaUser, FaGraduationCap, FaCode, FaSave } from 'react-icons/fa'; // REMOVED import

// Mocking getFirestore() and assuming it is exported from your firebase setup
const auth = getAuth(); 
const db = getFirestore(); 

const Profile = () => {
    const [profileData, setProfileData] = useState({
        fullName: auth.currentUser ? auth.currentUser.displayName || '' : '',
        email: auth.currentUser ? auth.currentUser.email || '' : '',
        phone: '',
        summary: '',
        education: [
            { institution: '', degree: '', years: '' }
        ],
        skills: ['React', 'JavaScript'], // Initialize with some mock skills
        newSkillInput: ''
    });
    const [loading, setLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState('');

    const userId = auth.currentUser ? auth.currentUser.uid : null;

    // --- Data Fetching Effect ---
    useEffect(() => {
        if (!userId) {
            setLoading(false);
            setMessage("User not logged in.");
            return;
        }

        const fetchProfile = async () => {
            try {
                const docRef = doc(db, "userProfiles", userId);
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                    const data = docSnap.data();
                    setProfileData(prev => ({ 
                        ...prev, 
                        ...data,
                        education: data.education && data.education.length > 0 ? data.education : [{ institution: '', degree: '', years: '' }],
                        skills: data.skills || ['React', 'JavaScript'],
                    }));
                } else {
                    setMessage("Profile not found. Start building it!");
                }
            } catch (err) {
                console.error("Error fetching profile:", err);
                setMessage("Failed to load profile data.");
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [userId]);


    // --- Handlers ---

    const handleFieldChange = (e) => {
        const { name, value } = e.target;
        setProfileData(prev => ({ ...prev, [name]: value }));
    };

    const handleEducationChange = (index, e) => {
        const { name, value } = e.target;
        const newEducation = profileData.education.map((edu, i) =>
            i === index ? { ...edu, [name]: value } : edu
        );
        setProfileData(prev => ({ ...prev, education: newEducation }));
    };

    const addEducationField = () => {
        setProfileData(prev => ({
            ...prev,
            education: [...prev.education, { institution: '', degree: '', years: '' }]
        }));
    };
    
    const handleSkillInput = (e) => {
        setProfileData(prev => ({ ...prev, newSkillInput: e.target.value }));
    };

    const addSkill = () => {
        if (profileData.newSkillInput.trim() && !profileData.skills.includes(profileData.newSkillInput.trim())) {
            setProfileData(prev => ({
                ...prev,
                skills: [...prev.skills, prev.newSkillInput.trim()],
                newSkillInput: ''
            }));
        }
    };

    const removeSkill = (skillToRemove) => {
        setProfileData(prev => ({
            ...prev,
            skills: prev.skills.filter(skill => skill !== skillToRemove)
        }));
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!userId) {
            setMessage("Cannot save: User not authenticated.");
            return;
        }

        setIsSubmitting(true);
        setMessage('Saving...');

        // Data to save (excluding the temp newSkillInput field)
        const dataToSave = {
            fullName: profileData.fullName,
            email: profileData.email,
            phone: profileData.phone,
            summary: profileData.summary,
            education: profileData.education,
            skills: profileData.skills,
        };

        try {
            const docRef = doc(db, "userProfiles", userId);
            await setDoc(docRef, dataToSave, { merge: true });
            setMessage('Profile successfully saved! 🎉');
        } catch (err) {
            console.error("Error saving profile:", err);
            setMessage("Failed to save profile. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };


    if (loading) {
        return <div className="profile-page-container">Loading profile editor...</div>;
    }

    // Prepare data for preview
    const firstEducation = profileData.education[0] || {};
    const skillList = profileData.skills.slice(0, 5); // Show top 5 skills in preview

    return (
        <div className="profile-wrapper">
            {/* Top Bar (Header) */}
            <header className="profile-top-bar">
                <div className="top-bar-content">
                    <h1 className="logo-title">Intern Profile Editor</h1>
                    <p className="user-info">User ID: {userId.slice(0, 15)}...</p>
                </div>
                <button 
                    className="btn-primary save-button" 
                    onClick={handleSubmit} 
                    disabled={isSubmitting}
                >
                    {/* Replaced <FaSave /> with a disk emoji */}
                    💾 {isSubmitting ? 'Saving...' : 'Save Profile'}
                </button>
            </header>

            {/* Main Content Area */}
            <div className="profile-content-area">
                
                {/* --- LEFT COLUMN: Editor Form --- */}
                <main className="editor-main-form">

                    {/* Notification/Message Area */}
                    {message && message !== 'Saving...' && (
                        <div className={`alert-message status-${message.includes('success') ? 'accepted' : 'pending'}`}>
                            {message}
                        </div>
                    )}

                    {/* 1. Contact Information & Summary */}
                    <section className="profile-card section-contact-info">
                        {/* Replaced <FaUser /> with a user symbol */}
                        <h2 className="section-title">👤 Contact Information</h2>
                        
                        <div className="form-grid-3">
                            <div className="form-group">
                                <label htmlFor="fullName">Full Name</label>
                                <input type="text" id="fullName" name="fullName" value={profileData.fullName} onChange={handleFieldChange} required />
                            </div>
                            <div className="form-group">
                                <label htmlFor="email">Email Address</label>
                                <input type="email" id="email" name="email" value={profileData.email} onChange={handleFieldChange} disabled />
                            </div>
                            <div className="form-group">
                                <label htmlFor="phone">Phone Number</label>
                                <input type="tel" id="phone" name="phone" value={profileData.phone} onChange={handleFieldChange} />
                            </div>
                        </div>

                        <h2 className="section-title professional-summary-title">Professional Summary</h2>
                        <div className="form-group">
                            <textarea 
                                id="summary" 
                                name="summary" 
                                rows="3" 
                                value={profileData.summary} 
                                onChange={handleFieldChange} 
                                placeholder="Highly motivated intern with a solid foundation in web development..."
                            />
                        </div>
                    </section>
                    
                    {/* 2. Education History */}
                    <section className="profile-card section-education">
                        {/* Replaced <FaGraduationCap /> with a graduation cap emoji */}
                        <h2 className="section-title">🎓 Education History</h2>
                        
                        <div className="education-table-wrapper">
                            <table>
                                <thead>
                                    <tr>
                                        <th>School/Institution</th>
                                        <th>Degree/Major</th>
                                        <th>Years Attended</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {profileData.education.map((edu, index) => (
                                        <tr key={index}>
                                            <td><input type="text" name="institution" value={edu.institution} onChange={(e) => handleEducationChange(index, e)} placeholder="State University" /></td>
                                            <td><input type="text" name="degree" value={edu.degree} onChange={(e) => handleEducationChange(index, e)} placeholder="B.S. Computer Science" /></td>
                                            <td><input type="text" name="years" value={edu.years} onChange={(e) => handleEducationChange(index, e)} placeholder="2019 - 2023" /></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <button type="button" onClick={addEducationField} className="btn-secondary add-education-btn">+ Add Education</button>
                    </section>

                    {/* 3. Skills */}
                    <section className="profile-card section-skills">
                        {/* Replaced <FaCode /> with a code symbol */}
                        <h2 className="section-title">⚡ Skills</h2>
                        
                        <div className="skill-tags">
                            {profileData.skills.map((skill, index) => (
                                <span key={index} className="skill-badge">
                                    {skill} <span className="remove-skill" onClick={() => removeSkill(skill)}>×</span>
                                </span>
                            ))}
                        </div>

                        <div className="skill-input-bar">
                            <input 
                                type="text" 
                                placeholder="Enter a skill (e.g., Python, Figma, Marketing)"
                                value={profileData.newSkillInput}
                                onChange={handleSkillInput}
                                onKeyDown={(e) => e.key === 'Enter' && addSkill()}
                            />
                            <button type="button" onClick={addSkill} className="btn-primary add-skill-btn">+ Add</button>
                        </div>
                    </section>
                    
                </main>

                {/* --- RIGHT COLUMN: Resume Preview (Draft) --- */}
                <aside className="resume-preview-sidebar">
                    <h3>Resume Preview (Draft)</h3>
                    <div className="preview-content">
                        <h4>{profileData.fullName || 'Your Name'}</h4>
                        <div className="divider"></div>
                        
                        {/* Summary Preview */}
                        <h5>Summary</h5>
                        <p className="preview-summary">{profileData.summary || 'Start typing your professional summary...'}</p>

                        {/* Education Preview */}
                        {firstEducation.institution && (
                            <>
                                <h5>Education</h5>
                                <p className="preview-item-title">{firstEducation.degree}</p>
                                <p className="preview-item-subtitle">{firstEducation.institution}</p>
                                <p className="preview-item-date">{firstEducation.years}</p>
                            </>
                        )}
                        
                        {/* Skills Preview */}
                        {skillList.length > 0 && (
                            <>
                                <h5>Technical Skills</h5>
                                <div className="preview-skill-tags">
                                    {skillList.map((skill, index) => (
                                        <span key={index} className="preview-skill-badge">{skill}</span>
                                    ))}
                                </div>
                            </>
                        )}

                        <p className="auto-save-text">Data is saved automatically and securely using Firestore.</p>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default Profile;