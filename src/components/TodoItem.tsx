import type { Todo } from "../api/todos";

export interface TodoItemProps {
  todo: Todo;
  onToggle: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export default function TodoItem({ todo, onToggle, onEdit, onDelete }: TodoItemProps) {
  const formattedDate = new Date(todo.createdAt).toLocaleString();

  return (
    <li className={`todo-item ${todo.isCompleted ? "completed" : ""}`}>
      <label className="todo-item__row">
        <input
          type="checkbox"
          className="todo-item__checkbox"
          checked={todo.isCompleted}
          onChange={onToggle}
          aria-label={todo.isCompleted ? "Mark as incomplete" : "Mark as complete"}
        />
        <div className="todo-item__content">
          <span className="todo-item__title">{todo.title}</span>
          {todo.description && (
            <p className="todo-item__description">{todo.description}</p>
          )}
          <span className="todo-item__meta">Created {formattedDate}</span>
        </div>
      </label>
      <div className="todo-item__actions">
        <button type="button" className="icon-btn" onClick={onEdit} aria-label="Edit">
          ✏️
        </button>
        <button type="button" className="icon-btn" onClick={onDelete} aria-label="Delete">
          🗑️
        </button>
      </div>
    </li>
  );
}
