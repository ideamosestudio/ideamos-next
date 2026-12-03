import { defineConfig } from '@playwright/test';

const production = process.env.QA_PRODUCTION === '1';
const serverURL = production ? 'http://127.0.0.1:4321/ideamos-next/' : 'http://127.0.0.1:4321/';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  webServer: {
    command: production ? 'npm run preview -- --host 127.0.0.1' : 'npm run dev -- --host 127.0.0.1',
    url: serverURL,
    reuseExistingServer: false,
    timeout: 30_000
  },
  use: {
    baseURL: process.env.QA_BASE_URL || serverURL,
    browserName: 'chromium',
    launchOptions: { executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' },
    reducedMotion: 'reduce'
  },
  reporter: [['list']]
});
