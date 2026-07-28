import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Home Page (Landing)
 * Public page shown to all users.
 * If authenticated, prompts to go to dashboard.
 * If not, prompts to login or register.
 */
const Home = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Organize Your Tasks <span className="hero-highlight">Effortlessly</span>
          </h1>
          <p className="hero-subtitle">
            A simple, secure task manager to help you stay organized and productive.
            Create, track, and complete tasks with ease.
          </p>

          <div className="hero-features">
            <div className="feature-item">
              <span className="feature-icon">✅</span>
              <span>Create & Manage Tasks</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🔒</span>
              <span>Secure Authentication</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🎯</span>
              <span>Priority Management</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">📱</span>
              <span>Responsive Design</span>
            </div>
          </div>

          <div className="hero-actions">
            {isAuthenticated ? (
              <button
                className="btn btn-primary btn-large"
                onClick={() => navigate('/dashboard')}
              >
                📋 Go to Dashboard
              </button>
            ) : (
              <>
                <Link to="/register" className="btn btn-primary btn-large">
                  📝 Get Started Free
                </Link>
                <Link to="/login" className="btn btn-secondary btn-large">
                  🔑 Sign In
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps-container">
          <div className="step-card">
            <div className="step-number">1</div>
            <h3>Create an Account</h3>
            <p>Sign up with your name, email, and a secure password. Your data is protected.</p>
          </div>
          <div className="step-card">
            <div className="step-number">2</div>
            <h3>Add Your Tasks</h3>
            <p>Create tasks with titles, descriptions, and priority levels to stay organized.</p>
          </div>
          <div className="step-card">
            <div className="step-number">3</div>
            <h3>Stay Productive</h3>
            <p>Track progress, update tasks, and mark them complete as you go.</p>
          </div>
        </div>
      </div>

      <footer className="landing-footer">
        <p>Built with React, Node.js, Express & MongoDB</p>
      </footer>
    </div>
  );
};

export default Home;

