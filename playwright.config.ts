import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  expect: { timeout: 5000 },
  
  reporter: [
    ['json', { outputFile: 'test-results/results.json' }] // custom JSON report
  ],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    baseURL: 'https://demowebshop.tricentis.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10_000,
    headless: true
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'headless',
      use: { ...devices['Desktop Chrome'], headless: true },
    },
    // we can also run test cases with headed mode by using below config
    {
      name: 'headed',
      use: { ...devices['Desktop Chrome'], headless: false },
    },
  ],
  outputDir: 'test-results/artifacts'
});
