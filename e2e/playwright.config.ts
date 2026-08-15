import { defineConfig } from '@playwright/test';

const baseURL = process.env.E2E_API_BASE_URL?.replace(/\/$/, '') || 'http://localhost:5000';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: 1,
  timeout: 30_000,
  reporter: [['list'], ['html', { outputFolder: 'playwright-report', open: 'never' }]],
  use: {
    baseURL,
    trace: 'on-first-retry',
  },
  projects: [{ name: 'api', testMatch: '**/*.api.spec.ts' }],
});
