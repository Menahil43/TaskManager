import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from './LoadingSpinner';

/**
 * ProtectedRoute Component
 * Wraps routes that require authentication.
 * Redirects unauthenticated users to the login page.
 * Preserves the intended URL so we can redirect back after login.
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - Protected content
 */
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  // Show loading spinner while checking auth state
  if (loading) {
    return (
      <div className="loading-container" style={{ minHeight: '60vh' }}>
        <LoadingSpinner size="large" />
        <p>Checking authentication...</p>
      </div>
    );
  }

  // If not authenticated, redirect to login with the current path as redirect
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  // Authenticated - render children
  return children;
};

export default ProtectedRoute;

