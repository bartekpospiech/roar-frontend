import { expect } from '@playwright/test'
import { loginStatusFactory } from '@roar/mocks'

import { test } from './fixtures/login-fixtures'
import { DashboardPage, LoginPage } from './pom'

const pin = '123456'

test.use({ authenticated: false })

test('Successful login with correct PIN', async ({ loginPage }) => {
  await loginPage.performLogin()
  await expect(loginPage.page, 'User redirected to dashboard').toHaveURL(DashboardPage.PAGE_URL)
})

test.describe('Unsuccessful login', () => {
  test('Error toast displayed after incorrect pin response from login/status', async ({ loginPage }) => {
    const loginStatusBodyResponses = [
      loginStatusFactory.state('INITIATING').build(),
      loginStatusFactory.state('WAITING_PARING').build(),
      loginStatusFactory.state('COMMUNICATING').build(),
      loginStatusFactory
        .state('ERROR')
        .errorCodeAndMessage(
          'CWM.03.014',
          'Incorrect PIN. Note that the c-key will be locked after 5 incorrect attempts.'
        )
        .build(),
    ]
    await loginPage.page.route('*/**/login/status', async route =>
      route.fulfill({ json: loginStatusBodyResponses.shift(), status: 200 })
    )
    await loginPage.performLogin()

    await expect(loginPage.errorPopUp, 'Error Toast should be shown').toContainText('Incorrect PIN')
  })

  test('Error toast displayed after sending a request to /login/status with missing error code and message', async ({
    loginPage,
  }) => {
    const loginStatusBodyResponses = [
      loginStatusFactory.state('INITIATING').build(),
      loginStatusFactory.state('WAITING_PARING').build(),
      loginStatusFactory.state('COMMUNICATING').build(),
      loginStatusFactory.state('ERROR').build(),
    ]

    await loginPage.page.route('*/**/login/status', async route =>
      route.fulfill({ json: loginStatusBodyResponses.shift(), status: 200 })
    )
    await loginPage.performLogin()

    await expect(loginPage.errorPopUp, 'Error Toast should be shown').toContainText('An error occurred while')
  })
})

test('Pasting pin from the clipboard into the login form', async ({ loginPage, page, context }, testInfo) => {
  const browserName = testInfo.project.name
  if (browserName !== 'firefox') {
    await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  }
  await loginPage.goto()

  const pin = 'dadcas'

  await test.step(`Writing text to clipboard`, async () => {
    await page.evaluate(text => {
      navigator.clipboard.writeText(text)
    }, pin)
  })

  await test.step('Pasting from clipboard into pin form', async () => {
    await loginPage.loginFields[3].click()
    await page.keyboard.press('Control+V')
    await expect(loginPage.continueButton).toBeEnabled()
  })

  await test.step(`Assert pin form is filled`, async () => {
    for (const [index, item] of loginPage.loginFields.entries()) {
      expect(await item.inputValue(), `Input ${item} to be: ${pin.charAt(index)}`).toEqual(pin.charAt(index))
    }
  })
})

test.describe('/login/init error responses', () => {
  const testLoginInitUnexpectedError = async (loginPage: LoginPage, status: number) => {
    await loginPage.page.route('*/**/login/init', async route => {
      expect(JSON.parse(route.request().postData()!), 'PIN sent as provided').toEqual({ pin: pin })
      await expect(loginPage.continueButton, 'continue button should be disabled').toBeDisabled()
      await expect(loginPage.continueButton, 'continue button should be loading').toHaveAttribute('data-loading')
      await route.fulfill({ status })
    })

    await loginPage.performLogin()
    await loginPage.page.waitForResponse(
      response => response.url().includes('/login/init') && response.status() === status
    )
    await loginPage.page.waitForLoadState('networkidle')

    await expect(loginPage.continueButton, 'continue button should be enabled').toBeEnabled()
    await expect(loginPage.continueButton, 'continue button should not be loading').not.toHaveAttribute('data-loading')
  }

  const genericErrorStatuses = [404, 401, 415, 500, 503]

  for (const status of genericErrorStatuses) {
    test(`when /login/init returns ${status}, continue button stops loading and is enabled`, async ({ loginPage }) =>
      await testLoginInitUnexpectedError(loginPage, status))
  }
})

test.describe('/login/status error responses', () => {
  const testLoginStatusError = async (loginPage: LoginPage, status: number) => {
    await loginPage.page.route('*/**/login/status', async route => {
      await route.fulfill({ status })
    })

    await loginPage.performLogin()

    await expect(loginPage.errorPopUp, 'Error message should contain explicit text').toContainText('An error occurred')
    await expect(
      loginPage.errorPopUp,
      '"Login with an invalid C-Key certificate" error should be visible'
    ).toBeVisible()
    await expect(loginPage.page, 'User should stay on /landlord/').toHaveURL(LoginPage.PAGE_URL)
  }

  const errorStatuses = [400, 404, 415, 500, 503, 418]

  for (const status of errorStatuses) {
    test(`when /login/status returns ${status}, error toast is displayed`, async ({ loginPage }) => {
      await testLoginStatusError(loginPage, status)
    })
  }
})
