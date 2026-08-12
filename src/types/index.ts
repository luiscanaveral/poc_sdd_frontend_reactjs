import type { CreateTodo, Todo, UpdateTodo } from "../api/todos";

/** Re-export the OpenAPI-derived domain types for convenience across the app. */
export type { CreateTodo, Todo, UpdateTodo };

/** Values submitted by the create/edit form. */
export interface TodoFormValues {
  title: string;
  description: string;
}
