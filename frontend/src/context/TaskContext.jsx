import { createContext, useContext, useEffect, useState } from "react";
import * as api from "../api/taskApi";
import toast from "react-hot-toast";


const TaskContext = createContext(null);

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadTasks = async (filters = {}) => {
    setLoading(true);
    try {
      const res = await api.fetchTasks(filters);
      setTasks(res.data);
    } catch {
      toast.error("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };  

  const addTask = async (data) => {
    const res = await api.createTask(data);
    setTasks((prev) => [...prev, res.data]);
    toast.success("Task created");
  };

  const editTask = async (id, data) => {
    const res = await api.updateTask(id, data);
    setTasks((prev) => prev.map((t) => (t.id === id ? res.data : t)));
    toast.success("Task updated");
  };

  const removeTask = async (id) => {
    await api.deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
    toast.success("Task deleted");
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <TaskContext.Provider
      value={{ tasks, loading, error, loadTasks, addTask, editTask, removeTask }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => useContext(TaskContext);
