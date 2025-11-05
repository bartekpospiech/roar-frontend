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
  systemLocked,
  systemLockScheduled,
  systemSessionMock,
} from '@roar/mocks'
const DASHBOARD_URL = './landlord/dashboard/'

test.beforeEach(async ({ context }) => {
  await context.route('*/**/notifications', async route => route.fulfill({ json: notificationMock }))
  await context.route('*/**/session', async route => route.fulfill({ json: systemSessionMock }))
  await context.route('*/**/basic-info', async route => route.fulfill({ json: basicInfoMock }))
  await context.addCookies([cookieAuthenticated])
})

test.afterEach(async ({ context }) => {
  await context.clearCookies()
})

test.describe('Notifications basic functionality', () => {
  test('screenshot test', async ({ page }) => {
    await page.goto(DASHBOARD_URL)
    await page.screenshot()
    await expect(page).toHaveScreenshot()
  })

  test('has title', async ({ page }) => {
    await page.goto(DASHBOARD_URL)
    await expect(page).toHaveTitle('CWM Multi-Tenant')
  })

  test('has notifications', async ({ page }) => {
    await page.goto(DASHBOARD_URL)
    await expect(page.getByText('Notification')).toBeVisible()
  })
})

test.describe('Notification states', () => {
  test('no notifications', async ({ page, context }) => {
    await context.route('*/**/notifications', async route => route.fulfill({ json: { notifications: [] } }))

    await page.goto(DASHBOARD_URL)
    await expect(page.getByText('No notifications right now')).toBeVisible()
    await expect(page.getByTestId('notifications-empty-state')).toBeVisible()
  })

  test('has part notifications', async ({ page, context }) => {
    await context.route('*/**/notifications', async route => route.fulfill({ json: partNotificationMock }))

    await page.goto(DASHBOARD_URL)
    await expect(page.getByTestId('notification-card')).toHaveCount(partNotificationMock?.notifications?.length ?? 0)
  })

  test('renders loading state', async ({ page, context }) => {
    await context.route('*/**/notifications', async route => {
      await new Promise(resolve => setTimeout(resolve, 3000))
      route.fulfill({ json: notificationMock })
    })

    await page.goto(DASHBOARD_URL)
    await expect(page.getByTestId('notification-loading')).toBeVisible()
  })
})

test.describe('Notification card elements', () => {
  test('display badge on notification card when status is WARN', async ({ page }) => {
    await page.goto(DASHBOARD_URL)

    const warnNotification = notificationMock.notifications.find(n => n.severity === 'WARN')
    if (warnNotification) {
      const card = page.getByTestId('notification-card').filter({ hasText: systemImportFinished })
      await expect(card).toBeVisible()
      await expect(card.getByTestId('notification-badge')).toBeVisible()

      await expect(card.getByText('Alert', { exact: true })).toBeVisible()
    }
  })

  test('display icon on notification card when status is not WARN', async ({ page }) => {
    await page.goto(DASHBOARD_URL)

    const warnNotification = notificationMock.notifications.find(n => n.severity !== 'WARN')
    if (warnNotification) {
      const card = page.getByTestId('notification-card').filter({ hasText: systemLocked })
      await expect(card).toBeVisible()
      await expect(card.getByTestId('notification-icon')).toBeVisible()

      await expect(card.getByText('Alert', { exact: true })).not.toBeVisible()
    }
  })
})

test.describe('Notification types', () => {
  const notificationTypes = [
    { name: 'LICENSE_EXPIRED_SOFT', text: licenseExpiredSoft },
    { name: 'LICENSE_EXPIRED_HARD', text: licenseExpiredHard },
    { name: 'LICENSE_MISSING', text: licenseMissing },
    { name: 'SYSTEM_LOCK_SCHEDULED', text: systemLockScheduled },
    { name: 'SYSTEM_IMPORT_FINISHED', text: systemImportFinished },
    { name: 'LICENSE_INCOMPATIBLE', text: systemImportFinished },
    { name: 'SYSTEM_LOCKED', text: systemLocked },
  ]

  for (const { name, text } of notificationTypes) {
    test(`notification type ${name} renders properly`, async ({ page }) => {
      await page.goto(DASHBOARD_URL)
      await expect(page.getByText(text, { exact: true })).toBeVisible()
    })
  }
})
