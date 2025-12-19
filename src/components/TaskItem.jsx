import React, { useCallback } from "react";
import { useTasks } from "../taskContext";

function TaskItem({ task, provided, snapshot }) {
  const { toggleTask, deleteTask } = useTasks();

  const handleToggle = useCallback(() => {
    toggleTask(task.id);
  }, [task.id, toggleTask]);

  const handleDelete = useCallback(() => {
    deleteTask(task.id);
  }, [task.id, deleteTask]);

  return (
    <div
      className={`task-item ${task.completed ? "completed" : ""} ${
        snapshot.isDragging ? "dragging" : ""
      }`}
      ref={provided.innerRef}
      {...provided.draggableProps}
      {...provided.dragHandleProps}
    >
      <label className="task-main">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={handleToggle}
        />
        <span className="task-title">{task.title}</span>
      </label>
      <button className="delete-btn" onClick={handleDelete}>
        ✕
      </button>
    </div>
  );
}

export default React.memo(TaskItem);



