import { expect, test } from '@playwright/test'

test('has title', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle('CWM Auth')
})

test('screenshot test', async ({ page }) => {
  await page.goto('/')
  await page.screenshot()
  await expect(page).toHaveScreenshot()
})
