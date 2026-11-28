import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: process.env.CI ? 2 : undefined,
  timeout: 15000,
  reporter: [
    ['list'],
    ['json', { outputFile: 'report.json' }],
    ['html', { open: 'never' }],
  ],
  use: {
    baseURL: 'http://localhost:4173',
    actionTimeout: 2500,
    navigationTimeout: 5000,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: {
    command: 'node app/server.js',
    url: 'http://localhost:4173/health',
    reuseExistingServer: !process.env.CI,
    timeout: 30000,
  },
});
