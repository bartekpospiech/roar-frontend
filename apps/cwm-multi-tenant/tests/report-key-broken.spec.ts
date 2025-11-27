import { test as base, expect } from '@playwright/test'
import {
  basicInfoMock,
  cookieAuthenticated,
  keyDetailsFactory,
  keyDetailsMock,
  systemSessionFactory,
  systemSessionMock,
} from '@roar/mocks'

import { KeyDetails } from './pom/key-details'

const test = base.extend<{ reportKey: KeyDetails }>({
  reportKey: async ({ page }, use) => {
    use(new KeyDetails(page))
  },
})

test.beforeEach(async ({ context }) => {
  await context.route('*/**/session', async route => route.fulfill({ json: systemSessionMock }))
  await context.route('*/**/basic-info', async route => route.fulfill({ json: basicInfoMock }))
  await context.route('*/**/key/*', async route => route.fulfill({ json: keyDetailsMock }))
  await context.addCookies([cookieAuthenticated])
})

test.afterEach(async ({ context }) => {
  await context.clearCookies()
})

const testReportBrokenDialog = async (reportKey: KeyDetails) => {
  await reportKey.goto()
  await expect(reportKey.button).toBeVisible()
  await reportKey.button.click()
  await expect(reportKey.brokenOption).toBeVisible()
  reportKey.brokenOption.click()
  await expect(reportKey.dialog).toBeVisible()
  await expect(reportKey.dialogReportButton).toBeVisible()
}

test.describe("'Report broken' dialog opens with 'Report' button visible", () => {
  test('dynamic key handed out to property managed by admin', async ({ reportKey, page }) => {
    await page.route('*/**/key/*', async route =>
      route.fulfill({ json: keyDetailsFactory.dynamic().managedByAdmin().build() })
    )
    await testReportBrokenDialog(reportKey)
  })

  test('connect key handed out to employee', async ({ reportKey, page }) => {
    await page.route('*/**/key/*', async route =>
      route.fulfill({ json: keyDetailsFactory.connect().assignedToEmployee().build() })
    )
    await testReportBrokenDialog(reportKey)
  })

  test('key is in stock', async ({ reportKey, page }) => {
    await page.route('*/**/key/*', async route => route.fulfill({ json: keyDetailsFactory.inStock().build() }))
    await testReportBrokenDialog(reportKey)
  })
})

test("'Report broken' dialog is closed without changes", async ({ reportKey }) => {
  await reportKey.goto()
  await reportKey.button.click()
  await reportKey.brokenOption.click()
  await expect(reportKey.dialog).toBeVisible()
  await expect(reportKey.dialogCancelButton).toBeVisible()
  await reportKey.dialogCancelButton.click()
  await expect(reportKey.dialog).not.toBeVisible()
})

test.describe("'Report key' button does not contain 'Broken' option", () => {
  const testBrokenOptionNotVisible = async (reportKey: KeyDetails) => {
    await reportKey.goto()
    await reportKey.button.click()
    await expect(reportKey.brokenOption).not.toBeVisible()
  }

  test('key is lost', async ({ reportKey, page }) => {
    await page.route('*/**/key/*', async route => route.fulfill({ json: keyDetailsFactory.lost().build() }))
    await testBrokenOptionNotVisible(reportKey)
  })

  test('key is broken', async ({ reportKey, page }) => {
    await page.route('*/**/key/*', async route => route.fulfill({ json: keyDetailsFactory.broken().build() }))
    await testBrokenOptionNotVisible(reportKey)
  })
})

test("'Report key' button is disabled when key handed out to property managed by tenant", async ({
  reportKey,
  page,
}) => {
  await page.route('*/**/key/*', async route => route.fulfill({ json: keyDetailsFactory.managedByTenant().build() }))
  await reportKey.goto()
  await expect(reportKey.button).toBeDisabled()
  await reportKey.button.hover()
  const tooltip = reportKey.page.getByRole('tooltip')
  await tooltip.waitFor({ state: 'visible', timeout: 5000 })
  await expect(tooltip).toHaveText('No options to report a key, because property is managed by Tenant')
})

test.describe('Correct permissions for report key broken', () => {
  test("'Report key' button not visible when KEY permission is set to VIEW", async ({ reportKey, page }) => {
    await page.route('*/**/session', async route => route.fulfill({ json: systemSessionFactory.key('VIEW').build() }))
    await reportKey.goto()
    await reportKey.keyDetailsHeading.waitFor()
    await expect(reportKey.button).not.toBeVisible()
  })
  test("'Report key' button visible when KEY permission is set to FULL", async ({ reportKey, page }) => {
    await page.route('*/**/session', async route => route.fulfill({ json: systemSessionFactory.key('FULL').build() }))
    await reportKey.goto()
    await expect(reportKey.button).toBeVisible()
  })
})
