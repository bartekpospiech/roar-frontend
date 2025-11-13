import { expect } from '@playwright/test'
import { cookieAuthenticated } from '@roar/mocks'

import { test } from './fixtures/login-fixtures'
import { DashboardPage, LoginPage } from './pom'

test.use({ authenticated: false })

test('User cannot view dashboard after successful logout', async ({ loginPage, dashboardPage, context }) => {
  await test.step('Going to dashboard while authenticated', async () => {
    await context.addCookies([cookieAuthenticated])
    await dashboardPage.goto()
  })

  await test.step('Logging out', async () => {
    await dashboardPage.userProfile.click()
    await dashboardPage.logoutButton.click()
  })

  await expect(loginPage.page, 'User redirected to /landlord/').toHaveURL(LoginPage.PAGE_URL)

  await test.step('Going to dashboard unauthenticated', () => dashboardPage.goto())

  await expect(loginPage.page, 'User cannot view dashboard when unauthenticated').not.toHaveURL(DashboardPage.PAGE_URL)
})

test('cookie AUTHENTICATED set after login and cleared after logout', async ({ loginPage, dashboardPage, context }) => {
  await loginPage.performLogin()

  await expect(loginPage.page, 'User should get redirected to /landlord/').toHaveURL(DashboardPage.PAGE_URL)

  const cookiesBeforeLogout = await context.cookies()
  const cookieNames = cookiesBeforeLogout.map(cookie => cookie.name)

  expect(cookieNames).toContain('AUTHENTICATED')

  await dashboardPage.userProfile.click()
  await dashboardPage.logoutButton.click()

  await expect(loginPage.page, 'User should stay on /landlord/').toHaveURL(LoginPage.PAGE_URL)

  const cookiesAfterLogout = await context.cookies()
  const remainingCookieNames = cookiesAfterLogout.map(cookie => cookie.name)

  expect(remainingCookieNames).not.toContain('AUTHENTICATED')
})
