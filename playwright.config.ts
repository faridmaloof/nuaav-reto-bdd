import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';
import path from 'node:path';
import { STANDARD_USER_STORAGE_STATE } from '@/config/paths';
import type { ScreenshotMode } from '@/fixtures/test';

const runningInCI = Boolean(process.env.CI);
const bddTestDir = defineBddConfig({
  features: 'features/**/*.feature',
  steps: ['steps/**/*.ts', 'src/fixtures/test.ts'],
  outputDir: 'playwright/generated-tests',
});

export default defineConfig<{ screenshotMode: ScreenshotMode }>({
  testDir: bddTestDir,
  outputDir: path.resolve(__dirname, 'playwright/results'),

  fullyParallel: true,
  forbidOnly: runningInCI,
  retries: runningInCI ? 1 : 0,
  workers: runningInCI ? 2 : undefined,
  use: {
    baseURL: 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',
    screenshot: 'only-on-failure',
    screenshotMode: 'BeforeAfterStep',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10_000,
    navigationTimeout: 15_000,
  },
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright/report', open: 'never' }],
  ],

  projects: [
    {
      name: 'setup',
      testDir: './tests',
      testMatch: /.*\.setup\.ts/,
    },
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], storageState: STANDARD_USER_STORAGE_STATE },
      dependencies: ['setup'],
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'], storageState: STANDARD_USER_STORAGE_STATE },
      dependencies: ['setup'],
    },
  ],
});
