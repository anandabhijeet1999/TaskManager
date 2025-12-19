import React, { useState, useCallback } from "react";
import { useTasks } from "../taskContext";

function TaskForm() {
  const { addTask } = useTasks();
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  const handleChange = useCallback((e) => {
    setValue(e.target.value);
    if (error) setError("");
  }, [error]);

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      const trimmed = value.trim();
      if (!trimmed) {
        setError("Task cannot be empty.");
        return;
      }
      addTask(trimmed);
      setValue("");
    },
    [value, addTask]
  );

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Add a new task..."
        value={value}
        onChange={handleChange}
      />
      <button type="submit">Add</button>
      {error && <div className="error-text">{error}</div>}
    </form>
  );
}

export default React.memo(TaskForm);



