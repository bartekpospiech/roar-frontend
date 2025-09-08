import { expect, test } from '@playwright/test'

import { server, systemInfo } from '@/mocks'

test.beforeAll(() => server.listen())
test.afterEach(() => server.resetHandlers())
test.afterAll(() => server.close())

test('screenshot test', async ({ page }) => {
  await page.goto('./')
  await page.screenshot()
  await expect(page).toHaveScreenshot({ maxDiffPixels: 100 })
})

test('has title', async ({ page }) => {
  await page.goto('./')
  await expect(page).toHaveTitle('CWM Multi-Tenant')
})

test('navigates to login page', async ({ page }) => {
  const response = await page.request.get('https://cwm-frontend3-gateway.cliqcwm.aa.st:8082/administrator/system-info')

  await page.goto('./')
  await expect(response).toBeOK()
  await expect(response.json()).resolves.toEqual(systemInfo)
})
