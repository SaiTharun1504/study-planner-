import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { useAuth } from './AuthContext.jsx';
import { getUserKey, loadFromStorage, saveToStorage } from '../utils/storage.js';

const TasksContext = createContext(null);

export const TasksProvider = ({ children }) => {
  const { auth } = useAuth();
  const [tasks, setTasks] = useState([]);

  const storageKey = auth ? getUserKey(auth.email) : null;

  useEffect(() => {
    if (!storageKey) return setTasks([]);
    const saved = loadFromStorage(storageKey, []);
    setTasks(saved);
  }, [storageKey]);

  useEffect(() => {
    if (!storageKey) return;
    saveToStorage(storageKey, tasks);
  }, [storageKey, tasks]);

  const addTask = (task) => {
    const newTask = { ...task, id: uuidv4(), completed: task.status === 'Completed' };
    setTasks((prev) => [newTask, ...prev]);
    return newTask;
  };

  const updateTask = (task) => {
    setTasks((prev) => prev.map((t) => (t.id === task.id ? { ...task, completed: task.status === 'Completed' } : t)));
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleTask = (id) => {
    setTasks((prev) => prev.map((t) => t.id === id ? { ...t, completed: !t.completed, status: t.completed ? 'Pending' : 'Completed' } : t));
  };

  const value = useMemo(() => ({ tasks, addTask, updateTask, deleteTask, toggleTask }), [tasks]);

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
};

export const useTasks = () => useContext(TasksContext);
