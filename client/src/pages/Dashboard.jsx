import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import LoadingSpinner from '../components/LoadingSpinner';
import Notification from '../components/Notification';
import taskService from '../services/api';

/**
 * Dashboard Page (Protected)
 * Main page after authentication showing user info and task manager.
 * Can only be accessed by authenticated users (wrapped in ProtectedRoute).
 */
const Dashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [notification, setNotification] = useState(null);
  const [editingTask, setEditingTask] = useState(null);

  // Fetch all tasks on component mount
  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const response = await taskService.getTasks();
      setTasks(response.data);
    } catch (error) {
      showNotification(
        'error',
        error.response?.data?.message || 'Failed to fetch tasks'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  /**
   * Show a notification message
   */
  const showNotification = (type, message) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 4000);
  };

  /**
   * Create a new task
   */
  const handleCreateTask = async (taskData) => {
    try {
      setSubmitting(true);
      const response = await taskService.createTask(taskData);
      setTasks((prev) => [response.data, ...prev]);
      showNotification('success', 'Task created successfully!');
      return true;
    } catch (error) {
      showNotification(
        'error',
        error.response?.data?.message || 'Failed to create task'
      );
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  /**
   * Update an existing task
   */
  const handleUpdateTask = async (id, taskData) => {
    try {
      setSubmitting(true);
      const response = await taskService.updateTask(id, taskData);
      setTasks((prev) =>
        prev.map((task) => (task._id === id ? response.data : task))
      );
      setEditingTask(null);
      showNotification('success', 'Task updated successfully!');
      return true;
    } catch (error) {
      showNotification(
        'error',
        error.response?.data?.message || 'Failed to update task'
      );
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  /**
   * Delete a task
   */
  const handleDeleteTask = async (id) => {
    try {
      setSubmitting(true);
      await taskService.deleteTask(id);
      setTasks((prev) => prev.filter((task) => task._id !== id));
      if (editingTask?._id === id) setEditingTask(null);
      showNotification('success', 'Task deleted successfully!');
    } catch (error) {
      showNotification(
        'error',
        error.response?.data?.message || 'Failed to delete task'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
  };

  return (
    <div className="app-container">
      {/* Welcome Banner */}
      <div className="welcome-banner">
        <div className="welcome-content">
          <h2>Welcome back, {user?.name || 'User'}! 👋</h2>
          <p className="welcome-email">{user?.email}</p>
        </div>
      </div>

      {notification && (
        <Notification
          type={notification.type}
          message={notification.message}
          onClose={() => setNotification(null)}
        />
      )}

      <main className="app-main">
        <section className="form-section">
          <h2 className="form-title">
            {editingTask ? '✏️ Edit Task' : '➕ Create New Task'}
          </h2>
          <TaskForm
            onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
            editingTask={editingTask}
            onCancelEdit={() => setEditingTask(null)}
            submitting={submitting}
          />
        </section>

        <section className="list-section">
          {loading ? (
            <div className="loading-container">
              <LoadingSpinner />
              <p>Loading tasks...</p>
            </div>
          ) : (
            <TaskList
              tasks={tasks}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
              submitting={submitting}
            />
          )}
        </section>
      </main>
    </div>
  );
};

export default Dashboard;

