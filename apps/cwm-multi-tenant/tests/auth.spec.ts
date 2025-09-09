import { expect, test } from '@playwright/test'

import { systemInfoMock } from '@/mocks'

test.beforeEach(async ({ context }) => {
  await context.route('*/**/system-info', async route => route.fulfill({ json: systemInfoMock }))
})

test('screenshot test', async ({ page }) => {
  await page.goto('./')
  await page.screenshot()
  await expect(page).toHaveScreenshot()
})

test('has title', async ({ page }) => {
  await page.goto('./')
  await expect(page).toHaveTitle('CWM Multi-Tenant')
})
