import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import { useTodos } from "./hooks/useTodos";
import type { TodoFormValues } from "./types";
import "./App.css";

export default function App() {
  const {
    todos,
    isLoading,
    isError,
    errorMessage,
    addTodo,
    updateTodo,
    toggleTodo,
    deleteTodo,
    refresh,
  } = useTodos();

  const [editingId, setEditingId] = useState<string | null>(null);

  const handleCreate = async (values: TodoFormValues) => {
    await addTodo({ title: values.title, description: values.description });
  };

  const handleSaveEdit = async (id: string, values: TodoFormValues) => {
    await updateTodo(id, { title: values.title, description: values.description });
    setEditingId(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🗒️ TODO List POC</h1>
        <p className="subtitle">
          React + TypeScript • OpenAPI-generated services • backend @ localhost:5000
        </p>
      </header>

      <main>
        <section className="create-section">
          <h2>New Todo</h2>
          <TodoForm
            submitLabel="Add Todo"
            onSubmit={handleCreate}
            placeholderTitle="What needs to be done?"
          />
        </section>

        <section className="list-section">
          <h2>Your Todos</h2>
          {isError && (
            <div className="error-banner">
              <span>⚠️ {errorMessage}</span>
              <button className="retry-btn" onClick={() => void refresh()}>
                Retry
              </button>
            </div>
          )}
          <TodoList
            todos={todos}
            isLoading={isLoading}
            editingId={editingId}
            onEdit={id => setEditingId(id)}
            onCancelEdit={() => setEditingId(null)}
            onSave={handleSaveEdit}
            onToggle={id => toggleTodo(id)}
            onDelete={id => deleteTodo(id)}
          />
        </section>
      </main>

      <footer className="app-footer">
        <small>
          TODO List POC — frontend • API contract: <code>openapi/swagger.json</code>
        </small>
      </footer>
    </div>
  );
}
