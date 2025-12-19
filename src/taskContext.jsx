import React, { createContext, useContext, useCallback } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage";

const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useLocalStorage("tasks", []);

  const addTask = useCallback((title) => {
    setTasks((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        title: title.trim(),
        completed: false,
        createdAt: Date.now(),
      },
    ]);
  }, [setTasks]);

  const toggleTask = useCallback(
    (id) => {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === id ? { ...task, completed: !task.completed } : task
        )
      );
    },
    [setTasks]
  );

  const deleteTask = useCallback(
    (id) => {
      setTasks((prev) => prev.filter((task) => task.id !== id));
    },
    [setTasks]
  );

  const reorderTasks = useCallback(
    (startIndex, endIndex) => {
      setTasks((prev) => {
        const newTasks = Array.from(prev);
        const [removed] = newTasks.splice(startIndex, 1);
        newTasks.splice(endIndex, 0, removed);
        return newTasks;
      });
    },
    [setTasks]
  );

  const value = {
    tasks,
    addTask,
    toggleTask,
    deleteTask,
    reorderTasks,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTasks must be used within a TaskProvider");
  }
  return context;
}



