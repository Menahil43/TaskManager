import axios from 'axios';

/**
 * Axios instance configured with the backend API URL.
 * Uses Vite proxy in development (proxied to localhost:5000)
 * or the VITE_API_URL environment variable in production.
 * Automatically attaches JWT token from localStorage to all requests.
 */
const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

/**
 * Request interceptor to attach JWT token to every API request
 */
api.interceptors.request.use(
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
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

/**
 * Task API service
 * Encapsulates all CRUD operations for tasks
 */
const taskService = {
  /**
   * Fetch all tasks
   * @returns {Promise} Response with tasks array
   */
  getTasks: async () => {
    const response = await api.get('/tasks');
    return response.data;
  },

  /**
   * Fetch a single task by ID
   * @param {string} id - Task ID
   * @returns {Promise} Response with task data
   */
  getTask: async (id) => {
    const response = await api.get(`/tasks/${id}`);
    return response.data;
  },

  /**
   * Create a new task
   * @param {Object} taskData - { title, description, completed, priority }
   * @returns {Promise} Response with created task
   */
  createTask: async (taskData) => {
    const response = await api.post('/tasks', taskData);
    return response.data;
  },

  /**
   * Update an existing task
   * @param {string} id - Task ID
   * @param {Object} taskData - Fields to update
   * @returns {Promise} Response with updated task
   */
  updateTask: async (id, taskData) => {
    const response = await api.put(`/tasks/${id}`, taskData);
    return response.data;
  },

  /**
   * Delete a task
   * @param {string} id - Task ID to delete
   * @returns {Promise} Response confirming deletion
   */
  deleteTask: async (id) => {
    const response = await api.delete(`/tasks/${id}`);
    return response.data;
  },
};

export default taskService;

