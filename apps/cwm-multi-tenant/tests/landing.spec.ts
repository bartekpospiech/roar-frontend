import { expect, test } from '@playwright/test'

test('screenshot test', async ({ page }) => {
  await page.goto('/')
  await page.screenshot()
  await expect(page).toHaveScreenshot()
})
