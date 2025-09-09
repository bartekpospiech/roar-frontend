import { expect, test } from '@playwright/test'
import { QueryCache } from '@tanstack/react-query'

import { systemInfo } from '@/mocks'

const queryCache = new QueryCache()

test.afterEach(() => {
  queryCache.clear()
})
test('screenshot test', async ({ page }) => {
  await page.route('*/**/system-info', async route => route.fulfill({ json: systemInfo }))
  await page.goto('./')
  await page.screenshot()
  await expect(page).toHaveScreenshot({ maxDiffPixels: 100 })
})

test('has title', async ({ page }) => {
  await page.goto('./')
  await expect(page).toHaveTitle('CWM Multi-Tenant')
})
