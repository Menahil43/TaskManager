import axios from 'axios';

/**
 * Axios instance configured for auth API calls.
 * Automatically attaches JWT token from localStorage to all requests.
 */
const authApi = axios.create({
  baseURL: '/api/auth',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

/**
 * Request interceptor to attach JWT token to every request
 */
authApi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Response interceptor to handle 401 errors globally
 */
authApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid - clear auth state
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // Redirect to login page
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

/**
 * Authentication API service
 * Encapsulates all auth-related API calls
 */
const authService = {
  /**
   * Register a new user
   * @param {Object} userData - { name, email, password }
   * @returns {Promise} Response with user data and token
   */
  register: async (userData) => {
    const response = await authApi.post('/register', userData);
    return response.data;
  },

  /**
   * Login an existing user
   * @param {Object} credentials - { email, password }
   * @returns {Promise} Response with user data and token
   */
  login: async (credentials) => {
    const response = await authApi.post('/login', credentials);
    return response.data;
  },

  /**
   * Get current user's profile
   * @returns {Promise} Response with user data
   */
  getProfile: async () => {
    const response = await authApi.get('/profile');
    return response.data;
  },
};

export default authService;

