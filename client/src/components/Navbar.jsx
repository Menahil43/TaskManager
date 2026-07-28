import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Navbar Component
 * Displays navigation links and auth-dependent buttons.
 * Shows login/register links when logged out, and user info/logout when logged in.
 */
const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  /**
   * Handle logout
   */
  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand" onClick={() => setMenuOpen(false)}>
          <span className="brand-icon">📋</span>
          <span className="brand-text">Task Manager</span>
        </Link>

        {/* Mobile menu toggle */}
        <button
          className="navbar-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span className={`hamburger ${menuOpen ? 'hamburger-open' : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>

        {/* Navigation links */}
        <div className={`navbar-links ${menuOpen ? 'navbar-links-open' : ''}`}>
          <Link
            to="/"
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>

          {isAuthenticated ? (
            <>
              <Link
                to="/dashboard"
                className="nav-link"
                onClick={() => setMenuOpen(false)}
              >
                Dashboard
              </Link>

              <div className="nav-user-section">
                <span className="nav-user-avatar">
                  {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                </span>
                <span className="nav-user-name">{user?.name || 'User'}</span>
              </div>

              <button
                className="btn btn-logout"
                onClick={() => {
                  handleLogout();
                  setMenuOpen(false);
                }}
              >
                🚪 Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="btn btn-login-nav"
                onClick={() => setMenuOpen(false)}
              >
                🔑 Sign In
              </Link>
              <Link
                to="/register"
                className="btn btn-primary"
                onClick={() => setMenuOpen(false)}
              >
                📝 Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

