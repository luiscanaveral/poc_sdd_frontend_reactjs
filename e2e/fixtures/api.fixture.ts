import { test as base, expect, type APIRequestContext } from '@playwright/test';

type ApiFixtures = {
  api: APIRequestContext;
  trackTodo: (id: string) => void;
};

export const test = base.extend<ApiFixtures>({
  api: async ({ request }, use, testInfo) => {
    const baseURL = testInfo.project.use.baseURL ?? 'http://localhost:5000';
    console.info(`[e2e] API target: ${baseURL}`);
    await use(request);
  },

  trackTodo: async ({ request }, use, testInfo) => {
    const ids: string[] = [];
    await use((id: string) => ids.push(id));

    for (const id of ids.reverse()) {
      const response = await request.delete(`/api/todos/${id}`);
      if (!response.ok() && response.status() !== 404) {
        await testInfo.attach(`cleanup-${id}`, {
          body: `Cleanup failed with HTTP ${response.status()}`,
          contentType: 'text/plain',
        });
      }
    }
  },
});

export { expect };
