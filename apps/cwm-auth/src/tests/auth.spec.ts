import { expect, test } from '@playwright/test'

test('has title', async ({ page }) => {
  await page.goto('./')
  await expect(page).toHaveTitle('CWM Auth')
})

test('screenshot test', async ({ page }) => {
  await page.goto('./')
  await page.screenshot()
  await expect(page).toHaveScreenshot({ maxDiffPixels: 100 })
})

test('c-key pin input visibility', async ({ page }) => {
  const field_one_input = page.locator('#pin-input-0')
  const field_two_input = page.locator('#pin-input-1')
  const field_three_input = page.locator('#pin-input-2')
  const field_four_input = page.locator('#pin-input-3')
  const field_five_input = page.locator('#pin-input-4')
  const field_six_input = page.locator('#pin-input-5')
  await page.goto('./')

  await expect(field_one_input).toBeVisible()
  await expect(field_two_input).toBeVisible()
  await expect(field_three_input).toBeVisible()
  await expect(field_four_input).toBeVisible()
  await expect(field_five_input).toBeVisible()
  await expect(field_six_input).toBeVisible()
})

test('c-key pin input fill', async ({ page }) => {
  const field_one_input = page.locator('#pin-input-0')
  const field_two_input = page.locator('#pin-input-1')
  const field_three_input = page.locator('#pin-input-2')
  const field_four_input = page.locator('#pin-input-3')
  const field_five_input = page.locator('#pin-input-4')
  const field_six_input = page.locator('#pin-input-5')
  await page.goto('./')

  await field_one_input.fill('7')
  await field_two_input.fill('8')
  await field_three_input.fill('9')
  await field_four_input.fill('0')
  await field_five_input.fill('1')
  await field_six_input.fill('2')

  await expect(field_one_input).toHaveValue('7')
  await expect(field_two_input).toHaveValue('8')
  await expect(field_three_input).toHaveValue('9')
  await expect(field_four_input).toHaveValue('0')
  await expect(field_five_input).toHaveValue('1')
  await expect(field_six_input).toHaveValue('2')
})

test('header about routing', async ({ page }) => {
  await page.goto('./')

  await page.getByRole('button', { name: 'About' }).click()
})

test('cliq connect download routing', async ({ page }) => {
  await page.goto('./')

  await page.getByRole('link', { name: 'Download CLIQ Connect here.' }).click()
  await expect(page).toHaveURL(/download/)
  await page.goBack()
  await expect(page).toHaveURL('/en')
})

test('app has a logo', async ({ page }) => {
  const logo = page.getByAltText('CWM Logo')
  await page.goto('./')

  await expect(logo).toBeVisible()
  await expect(logo).toHaveCount(1)
})

test('logo has a propper atributes', async ({ page }) => {
  const logo = page.getByAltText('CWM Logo')
  await page.goto('./')

  await page.waitForSelector('img')
  await expect(logo).toHaveAttribute('src', '/_next/static/media/logo-dark.3be8e653.svg')
  await expect(logo).toHaveAttribute('width', '56')
  await expect(logo).toHaveAttribute('height', '37')
})

test('app has a auth-form', async ({ page }) => {
  const form = page.getByTestId('auth-form')
  await page.goto('./')

  await expect(form).toBeVisible()
  await expect(form).not.toBeEmpty()
  await expect(form).toHaveCount(1)
})

test('auth-form has a label', async ({ page }) => {
  const label = page.getByTestId('auth-form.label')
  await page.goto('./')

  await expect(label).toBeVisible()
  await expect(label).not.toBeEmpty()
  await expect(label).toHaveText('Enter key-pin to login with C-key')
  await expect(label).toHaveCount(1)
  await expect(label).toHaveId('pin-input-label')
})

test('auth-form has a title', async ({ page }) => {
  const title = page.getByTestId('auth-form.title')
  await page.goto('./')

  await expect(title).toBeVisible()
  await expect(title).not.toBeEmpty()
  await expect(title).toHaveText('Welcome toCLIQ Web Manager')
  await expect(title).toHaveCount(1)
})

test('auth-form has a title with h1', async ({ page }) => {
  const heading = page.getByTestId('auth-form.title.heading')
  await page.goto('./')

  await expect(heading).toBeVisible()
  await expect(heading).not.toBeEmpty()
  await expect(heading).toHaveClass(/chakra-heading/)
  await expect(heading).toHaveText('CLIQ Web Manager')
  await expect(heading).toHaveCount(1)
})

test('auth-form has a footer', async ({ page }) => {
  const form_footer = page.getByTestId('auth-form.footer')
  await page.goto('./')

  await expect(form_footer).toBeVisible()
  await expect(form_footer).not.toBeEmpty()
  await expect(form_footer).toHaveCount(1)
})

test('auth-form has a footer text', async ({ page }) => {
  const form_footer_text = page.getByTestId('auth-form.footer.text')
  await page.goto('./')

  await expect(form_footer_text).toBeVisible()
  await expect(form_footer_text).not.toBeEmpty()
  await expect(form_footer_text).toHaveText(
    'You need to download CLIQ Connect application to login with Local PD and C-key.Download CLIQ Connect here.'
  )
  await expect(form_footer_text).toHaveCount(1)
})

test('app has a footer', async ({ page }) => {
  const footer = page.getByTestId('footer')
  await page.goto('./')

  await expect(footer).toBeVisible()
  await expect(footer).not.toBeEmpty()
  await expect(footer).toHaveCount(1)
})
test('app displays all locales to choose from', async ({ page }) => {
  await page.goto('./')

  await page.getByTestId('lang-picker.button').click()
  await expect(page.getByTestId('en-lang-button')).toBeVisible()
  await expect(page.getByTestId('pl-lang-button')).toBeVisible()
  await expect(page.getByTestId('fi-lang-button')).toBeVisible()
  await expect(page.getByTestId('de-lang-button')).toBeVisible()
  await expect(page.getByTestId('se-lang-button')).toBeVisible()
})
test('app redirects to another locale after click on the lang picker', async ({ page }) => {
  await page.goto('./')

  await page.getByTestId('lang-picker.button').click()
  await page.getByTestId('pl-lang-button').click()
  await expect(page).toHaveURL('/pl')
  await page.getByTestId('lang-picker.button').click()
  await page.getByTestId('en-lang-button').click()
  await expect(page).toHaveURL('/en')
})
