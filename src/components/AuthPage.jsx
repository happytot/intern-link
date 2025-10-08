
// src/components/AuthPage.jsx

import React, { useState, useEffect } from 'react';
import styles from './AuthPage.module.css'; 
import { useLocation, useNavigate } from 'react-router-dom';

// Import your Firebase authentication functions
import { auth } from '../firebase'; 
import { 
    signInWithEmailAndPassword, 
    createUserWithEmailAndPassword, 
    updateProfile 
} from "firebase/auth";

// src/components/AuthPage.jsx

// --- Error Code Translator ---
const translateFirebaseError = (errorCode) => {
    switch (errorCode) {
        // 🚨 ADD THIS NEW CASE for the current Firebase Error
        case 'auth/invalid-credential':
            return '❌ Invalid Credentials. Please check your email and password and try again.';
            
        // Older/Less common cases, but good to keep:
        case 'auth/wrong-password':
            return '❌ Invalid Credentials. Check your password and try again.';
        case 'auth/user-not-found':
            return '❌ No account found with that email.';
        
        case 'auth/email-already-in-use':
            return '❌ This email address is already registered.';
        case 'auth/invalid-email':
            return '❌ The email address format is invalid.';
        case 'auth/weak-password':
            return '❌ Password should be at least 6 characters.';
        default:
            // Fallback for unexpected errors
            return 'An unexpected error occurred. Please try again.';
    }
};

// ... (rest of the AuthPage component) ...

const AuthPage = () => {
    const location = useLocation(); 
    const navigate = useNavigate();

    const [isLoginView, setIsLoginView] = useState(true);
    const [loginData, setLoginData] = useState({ email: '', password: '' });
    const [signupData, setSignupData] = useState({ fullname: '', email: '', password: '' });
    
    const [message, setMessage] = useState('');
    const [userType, setUserType] = useState('user'); 

    // Handle URL parameters for user type (Student/Company)
    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const type = params.get('user');

        if (type === 'student' || type === 'company') {
            setUserType(type);
        }
    }, [location.search]);

    const capitalizedUserType = userType.charAt(0).toUpperCase() + userType.slice(1);

    // Helper function for showing messages
    const showMessage = (text, color = 'red') => {
        setMessage({ text, color });
        // The message disappears after 3 seconds
        setTimeout(() => setMessage(''), 3000); 
    };

    const handleGoBack = () => {
        navigate('/');
    };

   // LOGIN HANDLER
const handleLogin = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
        await signInWithEmailAndPassword(auth, loginData.email, loginData.password);
        
        // Success: Redirect to home route
        window.location.href = "/home"; 
    } catch (error) {
        // 🚨 FIX: Safely access the Firebase error code
        const errorCode = error.code || 'unknown-error'; 
        
        const userFriendlyMessage = translateFirebaseError(errorCode);
        showMessage(userFriendlyMessage);
        
        // OPTIONAL: Log the full error to the console for debugging
        console.error("Firebase Login Error:", error);
    }
};

// SIGNUP HANDLER
const handleSignup = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
        const userCredential = await createUserWithEmailAndPassword(
            auth, 
            signupData.email, 
            signupData.password
        );

        await updateProfile(userCredential.user, { displayName: signupData.fullname });
        
        showMessage("✅ Signup successful! You can now log in.", "green");

        setSignupData({ fullname: '', email: '', password: '' });
        setIsLoginView(true);

    } catch (error) {
        // 🚨 FIX: Safely access the Firebase error code
        const errorCode = error.code || 'unknown-error'; 
        
        const userFriendlyMessage = translateFirebaseError(errorCode);
        showMessage(userFriendlyMessage);

        // OPTIONAL: Log the full error to the console for debugging
        console.error("Firebase Signup Error:", error);
    }
};
    const handleLoginChange = (e) => {
        setLoginData({ ...loginData, [e.target.id]: e.target.value });
    };

    const handleSignupChange = (e) => {
        setSignupData({ ...signupData, [e.target.id]: e.target.value });
    };

    return (
        <div className={styles.bodyContainer}> 
            <div className={styles.container}>
                
                {/* BACK BUTTON (X) */}
                <button 
                    className={styles.backButton} 
                    onClick={handleGoBack}
                    aria-label="Go back to landing page"
                >
                    &times;
                </button>
                
                {/* -------------------- LOGIN FORM -------------------- */}
                <div 
                    className={`${styles.formBox} ${!isLoginView ? styles.hidden : ''}`}
                    id="login-box"
                >
                    <h2 id="login-title">{capitalizedUserType} Login</h2>
                    <form onSubmit={handleLogin} id="login-form">
                        <input type="hidden" name="userType" value={userType} />
                        
                        <div className={styles.inputGroup}>
                            <label htmlFor="email">Email</label>
                            <input 
                                type="email" 
                                id="email" 
                                value={loginData.email}
                                onChange={handleLoginChange}
                                required 
                            />
                        </div>
                        
                        <div className={styles.inputGroup}>
                            <label htmlFor="password">Password</label>
                            <input 
                                type="password" 
                                id="password" 
                                value={loginData.password}
                                onChange={handleLoginChange}
                                required 
                            />
                        </div>
                        
                        <button type="submit" id="loginBtn">Login</button>
                        
                        <p>
                            Don’t have an account? 
                            <button 
                                type="button" 
                                className={styles.linkButton} 
                                onClick={() => setIsLoginView(false)} 
                            >
                                Sign up
                            </button> 
                        </p>
                    </form>
                    {/* Message Display - Check if message exists AND is the current view */}
                    {message && isLoginView && (
                        <div style={{ color: message.color, marginTop: '10px' }}>
                            {message.text}
                        </div>
                    )}
                </div>

                
                {/* -------------------- SIGNUP FORM -------------------- */}
                <div 
                    className={`${styles.formBox} ${isLoginView ? styles.hidden : ''}`}
                    id="signup-box"
                >
                    <h2 id="signup-title">{capitalizedUserType} Sign Up</h2>
                    <form onSubmit={handleSignup} id="signup-form">
                        <input type="hidden" name="userType" value={userType} />
                        
                        <div className={styles.inputGroup}>
                            <label htmlFor="fullname">Full Name</label>
                            <input 
                                type="text" 
                                id="fullname" 
                                value={signupData.fullname}
                                onChange={handleSignupChange}
                                required 
                            />
                        </div>
                        
                        <div className={styles.inputGroup}>
                            <label htmlFor="email">Email</label>
                            <input 
                                type="email" 
                                id="email" 
                                value={signupData.email}
                                onChange={handleSignupChange}
                                required 
                            />
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="password">Password</label>
                            <input 
                                type="password" 
                                id="password" 
                                value={signupData.password}
                                onChange={handleSignupChange}
                                required 
                            />
                        </div>

                        
                        <button type="submit" id="signupBtn">Sign Up</button>
                        
                        <p>
                            Already have an account? 
                            <button 
                                type="button" 
                                className={styles.linkButton} 
                                onClick={() => setIsLoginView(true)} 
                            >
                                Login
                            </button>
                        </p>
                    </form>
                    {/* Message Display - Check if message exists AND is the current view */}
                    {message && !isLoginView && (
                        <div style={{ color: message.color, marginTop: '10px' }}>
                            {message.text}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}; 

export default AuthPage;