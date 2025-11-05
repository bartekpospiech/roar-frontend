import { expect, test } from '@playwright/test'
import { basicInfoMock, cookieAuthenticated, notificationMock, systemSessionMock } from '@roar/mocks'

test.beforeEach(async ({ context }) => {
  await context.route('*/**/notifications', async route => route.fulfill({ json: notificationMock }))
  await context.route('*/**/session', async route => route.fulfill({ json: systemSessionMock }))
  await context.route('*/**/basic-info', async route => route.fulfill({ json: basicInfoMock }))
  await context.addCookies([cookieAuthenticated])
})

test.afterEach(async ({ context }) => {
  await context.clearCookies()
})

test('screenshot test', async ({ page }) => {
  await page.goto('./landlord/dashboard/')
  await page.screenshot()
  await expect(page).toHaveScreenshot()
})
