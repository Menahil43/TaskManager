import React, { createContext, useState, useEffect, useCallback, useContext } from 'react';
import authService from '../services/authApi';

/**
 * Authentication Context
 * Provides auth state and methods throughout the app
 * 
 * Token Storage Decision:
 * We use localStorage for simplicity in this learning project.
 * 
 * Trade-offs:
 * - localStorage: Easier to implement, persists across tabs, but vulnerable to XSS attacks.
 * - HTTP-only cookies: More secure against XSS, but requires CSRF protection and server-side cookie handling.
 * 
 * For production apps with sensitive data, HTTP-only cookies with CSRF tokens are recommended.
 */
export const AuthContext = createContext(null);

/**
 * AuthProvider Component
 * Wraps the app and provides auth context to all children
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - Child components
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true); // True while checking stored auth

  /**
   * On mount, check for stored token and user data
   */
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  /**
   * Register a new user
   * @param {Object} userData - { name, email, password }
   * @returns {Promise<Object>} Result with success flag and message
   */
  const register = useCallback(async (userData) => {
    try {
      const response = await authService.register(userData);
      const { user: userData_, token: newToken } = response.data;

      // Store auth data
      localStorage.setItem('token', newToken);
      localStorage.setItem('user', JSON.stringify(userData_));
      setToken(newToken);
      setUser(userData_);

      return { success: true, message: response.message };
    } catch (error) {
      const message = error.response?.data?.message || 'Registration failed. Please try again.';
      return { success: false, message };
    }
  }, []);

  /**
   * Login an existing user
   * @param {Object} credentials - { email, password }
   * @returns {Promise<Object>} Result with success flag and message
   */
  const login = useCallback(async (credentials) => {
    try {
      const response = await authService.login(credentials);
      const { user: userData_, token: newToken } = response.data;

      // Store auth data
      localStorage.setItem('token', newToken);
      localStorage.setItem('user', JSON.stringify(userData_));
      setToken(newToken);
      setUser(userData_);

      return { success: true, message: response.message };
    } catch (error) {
      const message = error.response?.data?.message || 'Login failed. Please try again.';
      return { success: false, message };
    }
  }, []);

  /**
   * Logout the current user
   * Clears all auth data from localStorage and state
   */
  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  }, []);

  /**
   * Check if user is authenticated
   */
  const isAuthenticated = !!token && !!user;

  // Context value
  const value = {
    user,
    token,
    loading,
    isAuthenticated,
    register,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

/**
 * Custom hook to use auth context
 * @returns {Object} Auth context value
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;

