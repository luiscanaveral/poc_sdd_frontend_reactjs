import { expect } from '@playwright/test';

export type TodoResponse = {
  id: string;
  title: string;
  description: string;
  isCompleted: boolean;
  createdAt: string;
};

export type CreateTodoPayload = {
  title: string;
  description?: string;
};

export type UpdateTodoPayload = Partial<
  Pick<TodoResponse, 'title' | 'description' | 'isCompleted'>
>;

export function createTodoPayload(label = 'e2e'): CreateTodoPayload {
  const suffix = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  return {
    title: `${label} TODO ${suffix}`,
    description: `Created by Playwright API tests: ${suffix}`,
  };
}

export function expectTodoShape(value: unknown): asserts value is TodoResponse {
  expect(value).toEqual(
    expect.objectContaining({
      id: expect.stringMatching(
        /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
      ),
      title: expect.any(String),
      description: expect.any(String),
      isCompleted: expect.any(Boolean),
      createdAt: expect.any(String),
    })
  );
}

export function expectTodoList(value: unknown): asserts value is TodoResponse[] {
  expect(Array.isArray(value)).toBe(true);
  for (const todo of value as unknown[]) expectTodoShape(todo);
}
