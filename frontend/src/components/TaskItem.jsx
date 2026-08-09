import { useState } from "react";

export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [error, setError] = useState("");

  function startEditing() {
    setTitle(task.title);
    setDescription(task.description);
    setError("");
    setIsEditing(true);
  }

  async function handleSave() {
    if (!title.trim()) {
      setError("Title is required");
      return;
    }
    try {
      await onEdit(task.id, { title, description });
      setIsEditing(false);
    } catch (err) {
      setError(err.message);
    }
  }

  function handleCancel() {
    setIsEditing(false);
    setError("");
  }

  if (isEditing) {
    return (
      <li className="task-item editing">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
        />
        {error && <p className="form-error">{error}</p>}
        <div className="task-item-actions">
          <button onClick={handleSave}>Save</button>
          <button onClick={handleCancel} className="secondary">
            Cancel
          </button>
        </div>
      </li>
    );
  }

  return (
    <li className={task.completed ? "task-item completed" : "task-item"}>
      <div className="task-item-main">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <div>
          <p className="task-title">{task.title}</p>
          {task.description && (
            <p className="task-description">{task.description}</p>
          )}
        </div>
      </div>
      <div className="task-item-actions">
        <button onClick={startEditing}>Edit</button>
        <button onClick={() => onDelete(task.id)} className="danger">
          Delete
        </button>
      </div>
    </li>
  );
}
