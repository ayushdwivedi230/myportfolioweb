import { defineConfig, devices } from '@playwright/test';
import { existsSync } from 'node:fs';

const chromePath = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  reporter: 'list',
  use: { baseURL: 'http://127.0.0.1:4178', trace: 'retain-on-failure' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'], ...(process.platform === 'win32' && existsSync(chromePath) ? { launchOptions: { executablePath: chromePath } } : {}) } }],
  webServer: {
    command: 'node ./node_modules/vite/bin/vite.js --port 4178 --strictPort --host 127.0.0.1',
    url: 'http://127.0.0.1:4178',
    reuseExistingServer: !process.env.CI,
    timeout: 30000,
  },
});
