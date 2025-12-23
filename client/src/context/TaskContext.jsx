import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import io from 'socket.io-client';
import { useAuth } from './AuthContext.jsx';

const TaskContext = createContext(null);
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const TaskProvider = ({ children }) => {
  const { authRequest, token, user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0, limit: 10 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const socket = useMemo(() => {
    if (!token) return null;
    return io(API_BASE.replace('/api', ''), {
      auth: { token }
    });
  }, [token]);

  useEffect(() => {
    if (socket && user) {
      socket.emit('register', user.id);
      socket.on('tasks:update', ({ task }) => {
        setTasks((prev) => {
          const exists = prev.find((t) => t._id === task._id);
          if (!exists) return [task, ...prev];
          return prev.map((t) => (t._id === task._id ? task : t));
        });
      });
      socket.on('tasks:broadcast', ({ task, type }) => {
        if (type === 'deleted') {
          setTasks((prev) => prev.filter((t) => t._id !== task._id));
        }
      });
    }
    return () => {
      socket?.disconnect();
    };
  }, [socket, user]);

  const fetchTasks = async (page = 1, limit = 10) => {
    if (!token) return;
    setLoading(true);
    setError('');
    try {
      const res = await authRequest.get(`/tasks?page=${page}&limit=${limit}`);
      setTasks(res.data.data);
      setPagination(res.data.pagination);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const createTask = async (payload) => {
    try {
      const res = await authRequest.post('/tasks', payload);
      setTasks((prev) => [res.data, ...prev]);
      return true;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create task');
      return false;
    }
  };

  const updateTask = async (id, payload) => {
    try {
      const res = await authRequest.put(`/tasks/${id}`, payload);
      setTasks((prev) => prev.map((t) => (t._id === id ? res.data : t)));
      return true;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update task');
      return false;
    }
  };

  const deleteTask = async (id) => {
    try {
      await authRequest.delete(`/tasks/${id}`);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      return true;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete task');
      return false;
    }
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        pagination,
        loading,
        error,
        fetchTasks,
        createTask,
        updateTask,
        deleteTask
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => useContext(TaskContext);

