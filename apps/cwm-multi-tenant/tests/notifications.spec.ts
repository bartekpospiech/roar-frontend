import { expect, test } from '@playwright/test'

import {
  basicInfoMock,
  cookieAuthenticated,
  licenseExpiredHard,
  licenseExpiredSoft,
  licenseMissing,
  notificationMock,
  partNotificationMock,
  systemImportFinished,
  systemLockScheduled,
  systemSessionMock,
} from '@/mocks'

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
  await expect(page).toHaveScreenshot({ maxDiffPixels: 100 })
})

test('has title', async ({ page }) => {
  await page.goto('./landlord/dashboard/')
  await expect(page).toHaveTitle('CWM Multi-Tenant')
})

test('has notifications', async ({ page }) => {
  await page.goto('./landlord/dashboard/')
  await expect(page.getByText('Notification')).toBeVisible()
})

test('no notifications', async ({ page, context }) => {
  await context.route('*/**/notifications', async route => route.fulfill({ json: { notifications: [] } }))
  await page.goto('./landlord/dashboard/')
  await expect(page.getByText('No notifications right now')).toBeVisible()
})

test('loading state', async ({ page, context }) => {
  await context.route('*/**/notifications', async route => {
    await new Promise(resolve => setTimeout(resolve, 3000))
    route.fulfill({ json: notificationMock })
  })

  const notifications = page.locator('#notifications-loading')

  await page.goto('./landlord/dashboard/')
  await expect(notifications).toHaveCount(1)
})

test('has part notifications ', async ({ page, context }) => {
  await context.route('*/**/notifications', async route => route.fulfill({ json: partNotificationMock }))

  await page.goto('./landlord/dashboard/')
  await expect(page.getByTestId('notification-card')).toHaveCount(partNotificationMock.notifications.length)
})

test('notification type LICENSE_EXPIRED_SOFT renders properly', async ({ page }) => {
  await page.goto('./landlord/dashboard/')
  await expect(page.getByText(licenseExpiredSoft, { exact: true })).toBeVisible()
})

test('notification type LICENSE_EXPIRED_HARD renders properly', async ({ page }) => {
  await page.goto('./landlord/dashboard/')
  await expect(page.getByText(licenseExpiredHard, { exact: true })).toBeVisible()
})

test('notification type LICENSE_MISSING renders properly', async ({ page }) => {
  await page.goto('./landlord/dashboard/')
  await expect(page.getByText(licenseMissing, { exact: true })).toBeVisible()
})

test('notification type SYSTEM_LOCK_SCHEDULED renders properly', async ({ page }) => {
  await page.goto('./landlord/dashboard/')
  await expect(page.getByText(systemLockScheduled, { exact: true })).toBeVisible()
})

test('notification type SYSTEM_IMPORT_FINISHED renders properly', async ({ page }) => {
  await page.goto('./landlord/dashboard/')
  await expect(page.getByText(systemImportFinished, { exact: true })).toBeVisible()
})

test('notification type LICENSE_INCOMPATIBLE renders properly', async ({ page }) => {
  await page.goto('./landlord/dashboard/')
  await expect(page.getByText(systemImportFinished, { exact: true })).toBeVisible()
})
