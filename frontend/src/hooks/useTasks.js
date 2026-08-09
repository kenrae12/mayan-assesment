import { useState, useEffect, useCallback } from "react";
import * as tasksApi from "../api/tasks";

// Centralizes all task state + API calls so components stay simple.
export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all"); // all | active | inactive | completed
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await tasksApi.fetchTasks(search, filter);
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [search, filter]);

  // Debounce search so we don't fire a request on every keystroke.
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      loadTasks();
    }, 300);
    return () => clearTimeout(timeoutId);
  }, [loadTasks]);

  async function addTask(task) {
    const newTask = await tasksApi.createTask(task);
    setTasks((prev) => [newTask, ...prev]);
  }

  async function editTask(id, task) {
    const updated = await tasksApi.updateTask(id, task);
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
  }

  async function toggleComplete(id) {
    const updated = await tasksApi.toggleTask(id);
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
  }

  async function removeTask(id) {
    await tasksApi.deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return {
    tasks,
    search,
    setSearch,
    filter,
    setFilter,
    loading,
    error,
    addTask,
    editTask,
    toggleComplete,
    removeTask,
  };
}
