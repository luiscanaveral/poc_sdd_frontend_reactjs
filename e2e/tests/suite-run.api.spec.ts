import { test, expect } from '../fixtures/api.fixture';
import { expectTodoList } from '../utils/test-data';

test('runs an API smoke check against the TODO collection', async ({ api }) => {
  const response = await api.get('/api/todos');

  expect(response.status(), 'GET /api/todos status').toBe(200);
  expectTodoList(await response.json());
});
