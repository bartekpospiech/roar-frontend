import { test, expect } from '@playwright/test'

test('has title', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle('CWM Auth')
})

test('screenshot test', async ({ page }) => {
  await page.goto('/hand-in-key')
  await page.screenshot()
  await expect(page).toHaveScreenshot()
})
