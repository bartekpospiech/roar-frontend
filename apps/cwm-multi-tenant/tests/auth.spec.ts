import { test as base, expect } from '@playwright/test'
import { systemInfoMock } from '@roar/mocks'

import { AuthDetails, LoginPage } from './pom'

const test = base.extend<{ authDetails: AuthDetails; loginPage: LoginPage }>({
  authDetails: async ({ page }, use) => {
    use(new AuthDetails(page))
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page))
  },
})

test.beforeEach(async ({ context }) => {
  await context.route('*/**/system-info', async route => route.fulfill({ json: systemInfoMock }))
  const mksType = systemInfoMock.mksType || 'STANDARD'
  await context.addInitScript(type => {
    window.sessionStorage.setItem('mksType', type)
  }, mksType)
})

test('screenshot test', async ({ authDetails, page }) => {
  await authDetails.goto()
  await page.screenshot()
  await expect(page).toHaveScreenshot()
})

test('has title', async ({ authDetails, page }) => {
  await authDetails.goto()
  await expect(page).toHaveTitle('CWM Multi-Tenant')
})

test.describe('handle redirect to proper system', () => {
  test('pin input should be visible', async ({ authDetails }) => {
    await authDetails.goto()
    await expect(authDetails.pinInputFirst).toBeVisible()
    await expect(authDetails.pinInputSecond).toBeVisible()
    await expect(authDetails.pinInputThird).toBeVisible()
    await expect(authDetails.pinInputFourth).toBeVisible()
    await expect(authDetails.pinInputFifth).toBeVisible()
    await expect(authDetails.pinInputSixth).toBeVisible()
  })

  test('should be able to click Continue with mksName set to MULTI_TENANT', async ({ authDetails, page }) => {
    await authDetails.goto()
    await authDetails.pinInputFirst.fill('1')
    await authDetails.pinInputSecond.fill('2')
    await authDetails.pinInputThird.fill('3')
    await authDetails.pinInputFourth.fill('4')
    await authDetails.pinInputFifth.fill('5')
    await authDetails.pinInputSixth.fill('6')

    const mksType = await page.evaluate(() => window.sessionStorage.getItem('mksType'))
    if (mksType === 'MULTI_TENANT') {
      await expect(authDetails.authFormButton).toBeEnabled()
    }
  })

  test('should not be able to click Continue with mksName set to other than MULTI_TENANT', async ({
    authDetails,
    page,
  }) => {
    await authDetails.goto()
    await authDetails.pinInputFirst.fill('1')
    await authDetails.pinInputSecond.fill('2')
    await authDetails.pinInputThird.fill('3')
    await authDetails.pinInputFourth.fill('4')
    await authDetails.pinInputFifth.fill('5')
    await authDetails.pinInputSixth.fill('6')

    const mksType = await page.evaluate(() => window.sessionStorage.getItem('mksType'))
    if (mksType === 'STANDARD') {
      await expect(authDetails.authFormButton).toBeDisabled()
    }
  })
})

test.describe('/system-info error responses handled', () => {
  const testSystemInfoErrorDisplaysErrorPopUp = async (loginPage: LoginPage, status: number) => {
    await loginPage.page.route('*/**/system-info', async route => {
      await route.fulfill({ status })
    })

    await loginPage.goto()
    await loginPage.page.waitForResponse('*/**/system-info')

    await expect(
      loginPage.unexpectedApplicationError,
      '"Unexpected Application Error" should be displayed'
    ).toBeVisible()
  }

  const errorStatuses = [404, 406, 503, 418]
  for (const status of errorStatuses) {
    test(`When /system-info returns ${status}, generic error is displayed`, async ({ loginPage }) => {
      await testSystemInfoErrorDisplaysErrorPopUp(loginPage, status)
    })
  }
})
