import { useTasks } from "./hooks/useTasks.js";
import TaskForm from "./components/TaskForm.jsx";
import SearchBar from "./components/SearchBar.jsx";
import FilterTabs from "./components/FilterTabs.jsx";
import TaskList from "./components/TaskList.jsx";
import "./App.css";

export default function App() {
  const {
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
  } = useTasks();

  return (
    <div className="app">
      <h1>Task Manager</h1>

      <TaskForm onAdd={addTask} />

      <div className="controls">
        <SearchBar value={search} onChange={setSearch} />
        <FilterTabs value={filter} onChange={setFilter} />
      </div>

      {error && <p className="form-error">{error}</p>}

      {loading ? (
        <p className="empty-state">Loading tasks...</p>
      ) : (
        <TaskList
          tasks={tasks}
          onToggle={toggleComplete}
          onEdit={editTask}
          onDelete={removeTask}
        />
      )}
    </div>
  );
}
