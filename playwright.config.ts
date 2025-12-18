import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

const env = process.env.ENV || 'dev';
console.log(env);

dotenv.config({ path: path.resolve(__dirname, `.env.${env}`) });
console.log(process.env.CI_REPORT_BASE_URL);
/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ['html'],
    ['list'],
    // [
    //   'playwright-qase-reporter',
    //   {
    //     mode: 'testops', //or 'off' when develop local
    //     debug: false,
    //     testops: {
    //       api: {
    //         token: process.env.QASE_TOKEN,
    //       },
    //       project: process.env.QASE_PROJECT,
    //       uploadAttachments: true,
    //       run: {
    //         complete: true, // auto run after finish running
    //       },
    //     },
    //   },
    // ],    
    [
    './src/utils/full-discord-reporter.ts',
    {
      webhookUrl: process.env.DISCORD_WEBHOOK_URL,
    },
  ],
  ],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL: process.env.BASE_URL,

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
