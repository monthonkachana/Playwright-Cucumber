import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    testDir: './features',
    fullyParallel: true,
    workers: process.env.CI ? 1 : undefined,

    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] },
        },
        {
            name: 'firefox',
            use: { ...devices['Desktop Firefox'] },
        },
        {
            name: 'webkit',
            use: { ...devices['Desktop Safari'] },
        },
    ],
});