import { defineConfig, devices } from '@playwright/test';

const port = process.env.PORTFOLIO_TEST_PORT || '4317';
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  workers: 2,
  use: {
    baseURL,
    trace: 'retain-on-failure',
    launchOptions:
      process.env.PLAYWRIGHT_SINGLE_PROCESS === '1'
        ? { args: ['--single-process', '--in-process-gpu'] }
        : undefined,
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: `npm run start -- --hostname 127.0.0.1 --port ${port}`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
});
