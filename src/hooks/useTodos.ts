import { useCallback, useEffect, useState } from "react";
import * as todosApi from "../api/todos";
import type { CreateTodo, Todo, UpdateTodo } from "../api/todos";

export interface UseTodosResult {
  todos: Todo[];
  isLoading: boolean;
  isError: boolean;
  errorMessage: string | null;
  addTodo: (payload: CreateTodo) => Promise<void>;
  updateTodo: (id: string, payload: UpdateTodo) => Promise<void>;
  toggleTodo: (id: string) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
  refresh: () => Promise<void>;
}

export function useTodos(): UseTodosResult {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isError, setIsError] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const setError = useCallback((err: unknown) => {
    const msg = err instanceof Error ? err.message : String(err);
    setIsError(true);
    setErrorMessage(
      msg || "Something went wrong. Is the backend running on http://localhost:5000?"
    );
  }, []);

  const clearError = useCallback(() => {
    setIsError(false);
    setErrorMessage(null);
  }, []);

  const refresh = useCallback(async () => {
    setIsLoading(true);
    clearError();
    try {
      const items = await todosApi.fetchTodos();
      setTodos(items);
    } catch (err) {
      setError(err);
    } finally {
      setIsLoading(false);
    }
  }, [clearError, setError]);

  const addTodo = useCallback(
    async (payload: CreateTodo) => {
      clearError();
      try {
        const created = await todosApi.createTodo(payload);
        setTodos(prev => [created, ...prev]);
      } catch (err) {
        setError(err);
      }
    },
    [clearError, setError]
  );

  const updateTodo = useCallback(
    async (id: string, payload: UpdateTodo) => {
      clearError();
      try {
        const updated = await todosApi.updateTodo(id, payload);
        setTodos(prev => prev.map(t => (t.id === id ? updated : t)));
      } catch (err) {
        setError(err);
      }
    },
    [clearError, setError]
  );

  const toggleTodo = useCallback(
    async (id: string) => {
      const todo = todos.find(t => t.id === id);
      if (!todo) return;
      await updateTodo(id, { isCompleted: !todo.isCompleted });
    },
    [todos, updateTodo]
  );

  const deleteTodo = useCallback(
    async (id: string) => {
      clearError();
      try {
        await todosApi.deleteTodo(id);
        setTodos(prev => prev.filter(t => t.id !== id));
      } catch (err) {
        setError(err);
      }
    },
    [clearError, setError]
  );

  // Load on first mount only.
  useEffect(() => {
    void refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    todos,
    isLoading,
    isError,
    errorMessage,
    addTodo,
    updateTodo,
    toggleTodo,
    deleteTodo,
    refresh,
  };
}
