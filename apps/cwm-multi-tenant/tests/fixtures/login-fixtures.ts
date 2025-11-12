import { test as base, BrowserContext } from '@playwright/test'
import {
  basicInfoMock,
  cookieAuthenticated,
  extendedInfoMock,
  loginInitMock,
  loginStatusMock,
  notificationMock,
  systemInfoMock,
  systemSessionMock,
} from '@roar/mocks'

import { DashboardPage, LoginPage } from '../pom'

async function setDefaultRoutes(context: BrowserContext) {
  await context.route('*/**/system-info', async route => route.fulfill({ json: systemInfoMock }))
  await context.route('*/**/notifications', async route => route.fulfill({ json: notificationMock }))
  await context.route('*/**/login/init', async route => route.fulfill({ json: loginInitMock }))
  await context.route('*/**/login/status', async route => route.fulfill({ json: loginStatusMock }))
  await context.route('*/**/logout', async route => route.fulfill({ json: {}, status: 204 }))
  await context.route('*/**/session', async route => route.fulfill({ json: systemSessionMock }))
  await context.route('*/**/local-pd/basic-info', async route => route.fulfill({ json: basicInfoMock }))
  await context.route('*/**/local-pd/key2-extended-info', async route => route.fulfill({ json: extendedInfoMock }))
}

async function setAuthentication(context: BrowserContext, authenticated: boolean) {
  if (authenticated) {
    await context.addCookies([cookieAuthenticated])
  }
}

const test = base.extend<{
  loginPage: LoginPage
  authenticated: boolean
  dashboardPage: DashboardPage
}>({
  loginPage: async ({ context, page, authenticated }, use) => {
    await test.step('Set up default mock routes', async () => setDefaultRoutes(context))
    await test.step('Set up authentication state', async () => setAuthentication(context, authenticated))
    await use(new LoginPage(page))
    await test.step('Clear cookies', async () => context.clearCookies())
  },
  authenticated: [true, { option: true }],
  dashboardPage: async ({ context, page, authenticated }, use) => {
    await test.step('Set up default mock routes', async () => setDefaultRoutes(context))
    await test.step('Set up authentication state', async () => setAuthentication(context, authenticated))
    await use(new DashboardPage(page))
    await test.step('Clear cookies', async () => context.clearCookies())
  },
})

export { test }
