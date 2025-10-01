import { test as base, expect } from '@playwright/test'

import { basicInfoMock, cookieAuthenticated, extendedInfoMock, systemSessionFactory, systemSessionMock } from '@/mocks'
import { propertyFactory } from '@/mocks/property-factory'

import { PropertyDetails } from './pom/index.js'

const test = base.extend<{ propertyDetails: PropertyDetails }>({
  propertyDetails: async ({ page }, use) => {
    use(new PropertyDetails(page))
  },
})

test.beforeEach(async ({ context }) => {
  await context.route('*/**/session', async route => route.fulfill({ json: systemSessionMock }))
  await context.route('*/**/basic-info', async route => route.fulfill({ json: basicInfoMock }))
  await context.route('*/**/local-pd/key2-extended-info', async route => route.fulfill({ json: extendedInfoMock }))
  await context.addCookies([cookieAuthenticated])
})

test.afterEach(async ({ context }) => {
  await context.clearCookies()
})

test.describe("'Add app user' button", () => {
  test('is not visible when user is already activated', async ({ page, propertyDetails }) => {
    await page.route('*/**/property/*', async route =>
      route.fulfill({
        json: propertyFactory
          .email('user@example.com')
          .appUserActivated('4c5808f5-a890-4073-aa8d-37e9632ea119')
          .build(),
      })
    )
    await propertyDetails.goto()
    await expect(propertyDetails.addAppUserButton).not.toBeVisible()
  })

  test("'Add app user' is disabled and tooltip is shown when user has no email address", async ({
    page,
    propertyDetails,
  }) => {
    await page.route('*/**/property/*', async route =>
      route.fulfill({
        json: propertyFactory.email(null).build(),
      })
    )
    await propertyDetails.goto()
    await expect(propertyDetails.addAppUserButton).toBeVisible()
    await expect(propertyDetails.addAppUserButton).toBeDisabled()
    await propertyDetails.addAppUserButton.hover()
    const tooltip = propertyDetails.page.getByRole('tooltip')
    await tooltip.waitFor({ state: 'visible', timeout: 5000 })
    await expect(tooltip).toHaveText('Email required to activate CLIQ Mobile Manager')
  })

  test('is available when email is set and user is not activated', async ({ page, propertyDetails }) => {
    await page.route('*/**/property/*', async route =>
      route.fulfill({
        json: propertyFactory.email('user@example.com').appUserNotActivated().build(),
      })
    )
    await propertyDetails.goto()
    await expect(propertyDetails.addAppUserButton).toBeVisible()
    await expect(propertyDetails.addAppUserButton).not.toBeDisabled()
  })

  test(`is not visible with 'VISITOR: NONE' permissions`, async ({ propertyDetails }) => {
    await propertyDetails.page.route('*/**/session', async route =>
      route.fulfill({ json: systemSessionFactory.visitor('NONE').build() })
    )
    await propertyDetails.page.route('*/**/property/*', async route =>
      route.fulfill({
        json: propertyFactory.email('user@example.com').appUserNotActivated().build(),
      })
    )
    await propertyDetails.goto()
    await expect(propertyDetails.addAppUserButton).not.toBeVisible()
  })

  test(`is not visible with 'VISITOR: LIST' permissions`, async ({ propertyDetails }) => {
    await propertyDetails.page.route('*/**/session', async route =>
      route.fulfill({ json: systemSessionFactory.visitor('LIST').build() })
    )
    await propertyDetails.page.route('*/**/property/*', async route =>
      route.fulfill({
        json: propertyFactory.email('user@example.com').appUserNotActivated().build(),
      })
    )
    await propertyDetails.goto()
    await expect(propertyDetails.addAppUserButton).not.toBeVisible()
  })

  test(`is not visible with 'VISITOR: VIEW' permissions`, async ({ propertyDetails }) => {
    await propertyDetails.page.route('*/**/session', async route =>
      route.fulfill({ json: systemSessionFactory.visitor('VIEW').build() })
    )
    await propertyDetails.page.route('*/**/property/*', async route =>
      route.fulfill({
        json: propertyFactory.email('user@example.com').appUserNotActivated().build(),
      })
    )
    await propertyDetails.goto()
    await expect(propertyDetails.addAppUserButton).not.toBeVisible()
  })

  test(`is visible with 'VISITOR: FULL' permissions`, async ({ propertyDetails }) => {
    await propertyDetails.page.route('*/**/session', async route =>
      route.fulfill({ json: systemSessionFactory.visitor('FULL').build() })
    )
    await propertyDetails.page.route('*/**/property/*', async route =>
      route.fulfill({
        json: propertyFactory.email('user@example.com').appUserNotActivated().build(),
      })
    )
    await propertyDetails.goto()
    await expect(propertyDetails.addAppUserButton).toBeVisible()
  })
})

test.describe("'Activate app user' dialog", () => {
  test('contains correct data', async ({ propertyDetails }) => {
    const PROPERTY_EMAIL = 'user@example.com'

    await propertyDetails.page.route('*/**/property/*', async route =>
      route.fulfill({
        json: propertyFactory.email(PROPERTY_EMAIL).appUserNotActivated().build(),
      })
    )
    await propertyDetails.goto()
    await propertyDetails.openAddAppUserDialog()
    await expect(propertyDetails.dialog).toBeVisible()
    await expect(propertyDetails.dialog.getByRole('heading')).toHaveText('Activate app user')
    await expect(propertyDetails.dialog.getByRole('paragraph')).toHaveText(
      `An activation email will be sent with instructions for the tenant to start using the app. The app account can be deactivated if the tenant gives you administration rights.`
    )
    const input = propertyDetails.dialog.getByTestId('email_app_user')
    await expect(input).toBeVisible()
    await expect(input).toBeDisabled()
    await expect(propertyDetails.dialogActivate).toBeVisible()
    await expect(propertyDetails.dialogCancel).toBeVisible()
  })

  test("clicking 'Cancel' button closes the dialog without any changes", async ({ propertyDetails }) => {
    await propertyDetails.page.route('*/**/property/*', async route =>
      route.fulfill({
        json: propertyFactory.email('user@example.com').appUserNotActivated().build(),
      })
    )
    await propertyDetails.goto()
    await propertyDetails.openAddAppUserDialog()
    await propertyDetails.dialogCancel.click()
    await expect(propertyDetails.dialog).not.toBeVisible()
  })

  test("clicking 'Activate' button activates the CMM app", async ({ propertyDetails }) => {
    await propertyDetails.page.route('*/**/property/*', async route =>
      route.fulfill({
        json: propertyFactory.email('user@example.com').appUserNotActivated().build(),
      })
    )
    await propertyDetails.page.route('*/**/property/*/tenant', async route => route.fulfill({ status: 201 }))
    await propertyDetails.goto()
    await propertyDetails.openAddAppUserDialog()
    await propertyDetails.dialogActivate.click()
    await expect(propertyDetails.dialog).not.toBeVisible()
    const toast = propertyDetails.page.getByRole('status')
    await expect(toast).toBeVisible()
    await expect(toast).toHaveText(
      'Activation code generated and email sent. This also may indicate that the access already activated.'
    )
  })
  test('not possible to activate when email used by another user', async ({ propertyDetails }) => {
    await propertyDetails.page.route('*/**/property/*', async route =>
      route.fulfill({
        json: propertyFactory.email('user@example.com').appUserNotActivated().emailAlreadyInUse().build(),
      })
    )
    await propertyDetails.goto()
    await propertyDetails.openAddAppUserDialog()
    await expect(propertyDetails.dialog.getByText('Email already in use')).toBeVisible()
    await expect(propertyDetails.dialogActivate).toBeDisabled()
  })
})

test.describe("'Resend email' button", () => {
  test('is displayed when user is activated', async ({ propertyDetails }) => {
    await propertyDetails.page.route('*/**/property/*', async route =>
      route.fulfill({
        json: propertyFactory.email('user@example.com').appUserActivated(crypto.randomUUID()).build(),
      })
    )
    await propertyDetails.goto()
    await expect(propertyDetails.resendEmailButton).toBeVisible()
  })
  test('is not displayed when activation process is not started', async ({ propertyDetails }) => {
    await propertyDetails.page.route('*/**/property/*', async route =>
      route.fulfill({
        json: propertyFactory.email('user@example.com').appUserNotActivated().build(),
      })
    )
    await propertyDetails.goto()
    await expect(propertyDetails.resendEmailButton).not.toBeVisible()
  })
  test('clicking the button displays success toast', async ({ propertyDetails }) => {
    await propertyDetails.page.route('*/**/property/*', async route =>
      route.fulfill({
        json: propertyFactory.email('user@example.com').appUserActivated(crypto.randomUUID()).build(),
      })
    )
    await propertyDetails.page.route('*/**/send-account-activation-email', async route =>
      route.fulfill({ status: 204 })
    )
    await propertyDetails.goto()
    await propertyDetails.resendEmailButton.click()
    const toast = propertyDetails.page.getByRole('status')
    await expect(toast).toBeVisible()
    await expect(toast).toHaveText('Email has been sent.')
  })
})
