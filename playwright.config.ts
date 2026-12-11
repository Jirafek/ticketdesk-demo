import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:3100' + (process.env.NEXT_PUBLIC_BASE_PATH || '') + '/';

export default defineConfig({
  testDir: './tests',
  use: { baseURL, screenshot: 'only-on-failure',
    launchOptions: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE } : {} },
  webServer: {
    command: 'npm run preview',
    url: baseURL,
    reuseExistingServer: false,
  },
});
