
import { defineConfig, devices } from '@playwright/test';
import { config } from './src/config/environment.config';

export default defineConfig({

    // Test directory
    testDir: './tests',

    // Execute tests in parallel
    fullyParallel: true,

    // Fail if test.only is committed in CI
    forbidOnly: !!process.env.CI,

    // Retry failed tests in CI
    retries: process.env.CI ? 2 : 0,

    globalSetup: './src/fixtures/global-setup.ts',

    // Configure workers
    ...(process.env.CI ? { workers: 2 } : {}),
    // Reporting
    reporter: [
        ['list'],
        ['html', { open: 'never' }]
    ],

    // Shared browser configuration
    use: {
        baseURL: config.baseUrl,

        headless: true,

        screenshot: 'only-on-failure',

        video: 'retain-on-failure',

        trace: 'on-first-retry',

        actionTimeout: 15000,

        navigationTimeout: 30000
    },

    // Browser projects
    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] }
        },
        {
            name: 'firefox',
            use: { ...devices['Desktop Firefox'] }
        },
        {
            name: 'webkit',
            use: { ...devices['Desktop Safari'] }
        }
    ],

    // Test timeout
    timeout: 60000,

    // Assertion timeout
    expect: {
        timeout: 10000
    }

});
