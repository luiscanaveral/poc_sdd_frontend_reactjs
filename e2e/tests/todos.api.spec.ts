import { randomUUID } from 'node:crypto';

import { test, expect } from '../fixtures/api.fixture';
import type { APIRequestContext } from '@playwright/test';
import {
  createTodoPayload,
  expectTodoList,
  expectTodoShape,
  type TodoResponse,
} from '../utils/test-data';

async function createTodo(api: APIRequestContext, trackTodo: (id: string) => void) {
  const response = await api.post('/api/todos', { data: createTodoPayload() });
  expect(response.status(), 'POST /api/todos status').toBe(201);

  const todo = (await response.json()) as TodoResponse;
  expectTodoShape(todo);
  trackTodo(todo.id);
  return todo;
}

test.describe('TODO API lifecycle', () => {
  test('lists TODOs', async ({ api }) => {
    const response = await api.get('/api/todos');

    expect(response.status(), 'GET /api/todos status').toBe(200);
    expectTodoList(await response.json());
  });

  test('creates and retrieves a TODO', async ({ api, trackTodo }) => {
    const created = await createTodo(api, trackTodo);
    const response = await api.get(`/api/todos/${created.id}`);

    expect(response.status(), 'GET /api/todos/{id} status').toBe(200);
    const retrieved = (await response.json()) as TodoResponse;
    expectTodoShape(retrieved);
    expect(retrieved).toEqual(created);
  });

  test('updates a TODO and persists the changed values', async ({ api, trackTodo }) => {
    const created = await createTodo(api, trackTodo);
    const update = {
      title: `${created.title} updated`,
      description: 'Updated by the Playwright API suite',
      isCompleted: true,
    };
    const updateResponse = await api.put(`/api/todos/${created.id}`, { data: update });

    expect(updateResponse.status(), 'PUT /api/todos/{id} status').toBe(200);
    const updated = (await updateResponse.json()) as TodoResponse;
    expectTodoShape(updated);
    expect(updated).toEqual(expect.objectContaining(update));

    const getResponse = await api.get(`/api/todos/${created.id}`);
    expect(getResponse.status()).toBe(200);
    expect(await getResponse.json()).toEqual(expect.objectContaining(update));
  });

  test('deletes a TODO', async ({ api, trackTodo }) => {
    const created = await createTodo(api, trackTodo);
    const response = await api.delete(`/api/todos/${created.id}`);

    expect(response.status(), 'DELETE /api/todos/{id} status').toBe(204);
    const getResponse = await api.get(`/api/todos/${created.id}`);
    expect(getResponse.status(), 'deleted TODO lookup status').toBe(404);
    trackTodo(created.id);
  });

  test('rejects an invalid create payload', async ({ api }) => {
    const response = await api.post('/api/todos', { data: {} });

    expect([400, 422], 'invalid create status').toContain(response.status());
  });

  test('returns not found for an unknown TODO', async ({ api }) => {
    const response = await api.get(`/api/todos/${randomUUID()}`);

    expect(response.status(), 'unknown TODO status').toBe(404);
  });
});
