import client from "./client";
import type { components } from "./generated";

/* ---- Domain types derived directly from the generated OpenAPI contract ---- */
export type Todo = components["schemas"]["Todo"];
export type CreateTodo = components["schemas"]["CreateTodo"];
export type UpdateTodo = components["schemas"]["UpdateTodo"];

/* ---- Service functions: every call is fully typed against the contract ---- */

/** GET /api/todos — retrieve all TODO items */
export async function fetchTodos(): Promise<Todo[]> {
  const { data, error } = await client.GET("/api/todos");
  if (error) throw toReadableError(error);
  return (data ?? []) as Todo[];
}

/** POST /api/todos — create a new TODO item */
export async function createTodo(payload: CreateTodo): Promise<Todo> {
  const { data, error } = await client.POST("/api/todos", { body: payload });
  if (error) throw toReadableError(error);
  const todo = data as Todo | null;
  if (!todo) throw new Error("No data returned from server");
  return todo;
}

/** GET /api/todos/{id} — retrieve a single TODO item */
export async function getTodo(id: string): Promise<Todo> {
  const { data, error } = await client.GET("/api/todos/{id}", {
    params: { path: { id } },
  });
  if (error) throw toReadableError(error);
  const todo = data as Todo | null;
  if (!todo) throw new Error("No data returned from server");
  return todo;
}

/** PUT /api/todos/{id} — update an existing TODO item */
export async function updateTodo(id: string, payload: UpdateTodo): Promise<Todo> {
  const { data, error } = await client.PUT("/api/todos/{id}", {
    params: { path: { id } },
    body: payload,
  });
  if (error) throw toReadableError(error);
  const todo = data as Todo | null;
  if (!todo) throw new Error("No data returned from server");
  return todo;
}

/** DELETE /api/todos/{id} — delete a TODO item */
export async function deleteTodo(id: string): Promise<void> {
  const { error } = await client.DELETE("/api/todos/{id}", {
    params: { path: { id } },
  });
  if (error) throw toReadableError(error);
}

/** Normalize an openapi-fetch error (network failure, 4xx/5xx, validation) into a readable Error. */
function toReadableError(error: unknown): Error {
  if (error instanceof Error) return error;
  if (error && typeof error === "object") {
    const e = error as { detail?: unknown; message?: unknown };
    const detail = e.detail;
    if (typeof detail === "string") return new Error(detail);
    if (detail && typeof detail === "object" && "message" in detail) {
      const inner = (detail as { message?: unknown }).message;
      if (typeof inner === "string") return new Error(inner);
    }
    if (typeof e.message === "string") return new Error(e.message);
  }
  return new Error("Request failed");
}
