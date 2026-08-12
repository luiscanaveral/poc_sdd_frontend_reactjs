import TodoForm from "./TodoForm";
import TodoItem from "./TodoItem";
import type { Todo } from "../api/todos";
import type { TodoFormValues } from "../types";

export interface TodoListProps {
  todos: Todo[];
  isLoading: boolean;
  editingId: string | null;
  onEdit: (id: string) => void;
  onCancelEdit: () => void;
  onSave: (id: string, values: TodoFormValues) => Promise<void>;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TodoList({
  todos,
  isLoading,
  editingId,
  onEdit,
  onCancelEdit,
  onSave,
  onToggle,
  onDelete,
}: TodoListProps) {
  if (isLoading) return <p className="loading">Loading todos…</p>;
  if (todos.length === 0) return <p className="empty">No todos yet. Add one above!</p>;

  return (
    <ul className="todo-list">
      {todos.map(todo => (
        <li key={todo.id} className="todo-list__row">
          {editingId === todo.id ? (
            <>
              <TodoForm
                initialValues={{ title: todo.title, description: todo.description }}
                submitLabel="Update"
                onSubmit={values => onSave(todo.id, values)}
              />
              <button type="button" className="cancel-edit-btn" onClick={onCancelEdit}>
                Cancel
              </button>
            </>
          ) : (
            <TodoItem
              todo={todo}
              onEdit={() => onEdit(todo.id)}
              onToggle={() => onToggle(todo.id)}
              onDelete={() => onDelete(todo.id)}
            />
          )}
        </li>
      ))}
    </ul>
  );
}
