import { expect, test } from '@playwright/test'

test('screenshot test', async ({ page }) => {
  await page.goto('/')
  await page.screenshot()
  await expect(page).toHaveScreenshot()
})

test('app displays 404 page if the route is wrong', async ({ page }) => {
  const title = page.getByText('Sorry, we could not find the page you are looking for')
  const label = page.getByText('Page not found')
  await page.goto('./system-settings1')
  
  await expect(title).toBeVisible()
  await expect(label).toBeVisible()
})

test('has title', async ({ page }) => {
  await page.goto('./')
  await expect(page).toHaveTitle('CWM Multi-Tenant')
})

test('page has navbar', async ({ page }) => {
  const navbar = page.getByTestId('navbar')
  await page.goto('/')

  await expect(navbar).toBeVisible()
  await expect(navbar).not.toBeEmpty()
})

test('navbar has logo', async ({ page }) => {
  const logo = page.getByTestId('navbar.logo')
  await page.goto('/')

  await expect(logo).toBeVisible()
})

test('navbar displays route names after language is changed to PL', async ({ page }) => {
  const home = page.getByRole('link', { name: 'Strona główna' })
  const system_settings = page.getByRole('link', { name: 'Ustawienia systemu' })
  await page.goto('/')

  await page.getByTestId('lang-picker.button').click()
  await page.getByTestId('pl-lang-button').click()
  await expect(home).toBeVisible()
  await expect(system_settings).toBeVisible()
})

test('navbar displays route names after language is changed back and forth', async ({ page }) => {
  const home_pl = page.getByRole('link', { name: 'Strona główna' })
  const system_settings_pl = page.getByRole('link', { name: 'Ustawienia systemu' })
  const home_en = page.getByRole('link', { name: 'Home' })
  const system_settings_en = page.getByRole('link', { name: 'System settings' })
  await page.goto('/')

  await page.getByTestId('lang-picker.button').click()
  await page.getByTestId('pl-lang-button').click()
  await expect(home_pl).toBeVisible()
  await expect(system_settings_pl).toBeVisible()

  await page.goto('/')

  await page.getByTestId('lang-picker.button').click()
  await page.getByTestId('en-lang-button').click()
  await expect(home_en).toBeVisible()
  await expect(system_settings_en).toBeVisible()
})
