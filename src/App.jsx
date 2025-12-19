import React, { useMemo, useState, useCallback } from "react";
import { useTasks } from "./taskContext";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import ThemeToggle from "./components/ThemeToggle";

const FILTERS = {
  all: () => true,
  completed: (task) => task.completed,
  pending: (task) => !task.completed,
};

function App() {
  const { tasks } = useTasks();
  const [filter, setFilter] = useState("all");

  const filteredTasks = useMemo(
    () => tasks.filter(FILTERS[filter]),
    [tasks, filter]
  );

  const handleFilterChange = useCallback((value) => {
    setFilter(value);
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Advanced Task Manager</h1>
        <ThemeToggle />
      </header>

      <main className="app-main">
        <TaskForm />

        <div className="filter-bar">
          <button
            className={filter === "all" ? "active" : ""}
            onClick={() => handleFilterChange("all")}
          >
            All
          </button>
          <button
            className={filter === "completed" ? "active" : ""}
            onClick={() => handleFilterChange("completed")}
          >
            Completed
          </button>
          <button
            className={filter === "pending" ? "active" : ""}
            onClick={() => handleFilterChange("pending")}
          >
            Pending
          </button>
        </div>

        <TaskList tasks={filteredTasks} />
      </main>
    </div>
  );
}

export default App;



