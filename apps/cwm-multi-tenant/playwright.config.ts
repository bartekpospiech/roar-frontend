import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  timeout: 30 * 1000,
  use: {
    baseURL: 'https://localhost:3000/landlord',
    trace: 'retain-on-failure',
    clientCertificates: [
      {
        origin: 'https://localhost:3000',
        pfxPath: './certs/client.pfx',
        passphrase: '123456',
      },
    ],
    ignoreHTTPSErrors: true,
  },
  expect: {
    toHaveScreenshot: { maxDiffPixels: 99 },
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'], viewport: { width: 1440, height: 900 } },
    },
    {
      name: 'chromium-hidpi',
      use: { ...devices['Desktop Chrome HiDPI'], viewport: { width: 2880, height: 1800 } },
    },
  ],
})
