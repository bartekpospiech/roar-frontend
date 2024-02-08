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
  const pages = page.context().pages()
  await page.goto('./')

  await page.getByRole('link', { name: 'Download CLIQ Connect here.' }).click()
  await page.waitForTimeout(3000)
  expect(pages.length).toBe(1)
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
  await expect(logo).toHaveAttribute('src', '/assets/logo-dark.svg')
  await expect(logo).toHaveAttribute('alt', 'CWM Logo')
})

test('app has a auth-form', async ({ page }) => {
  const form = page.getByTestId('auth-form')
  await page.goto('./')

  await expect(form).toBeVisible()
  await expect(form).not.toBeEmpty()
  await expect(form).toHaveCount(1)
})

test('auth-form has a label', async ({ page }) => {
  const label = page.getByText('Enter key-pin to login with C-key')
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

test('app changes lang back and forth', async ({ page }) => {
  const welcome_en = page.getByText('Welcome to', { exact: true })
  const welcome_pl = page.getByText('Witamy w', { exact: true })
  await page.goto('/')

  await page.getByTestId('lang-picker.button').click()
  await page.getByTestId('pl-lang-button').click()
  await expect(welcome_pl).toBeVisible()

  await page.goto('/')

  await page.getByTestId('lang-picker.button').click()
  await page.getByTestId('en-lang-button').click()
  await expect(welcome_en).toBeVisible()
})

test('navbar displays route names after language is changed back and forth', async ({ page }) => {
  const about_en = page.getByText('About', { exact: true })
  const change_pin_en = page.getByRole('button', { name: 'Change PIN' })
  const license_agreement_en = page.getByText('License agreement', { exact: true })
  const notice_en = page.getByText('Information notice', { exact: true })
  const about_pl = page.getByText('Informacje', { exact: true })
  const change_pin_pl = page.getByRole('button', { name: 'Zmień PIN' })
  const license_agreement_pl = page.getByText('Umowa licencyjna', { exact: true })
  const notice_pl = page.getByText('Nota informacyjna', { exact: true })
  await page.goto('/')

  await page.getByTestId('lang-picker.button').click()
  await page.getByTestId('pl-lang-button').click()
  await expect(about_pl).toBeVisible()
  await expect(change_pin_pl).toBeVisible()
  await page.getByRole('button', { name: 'Informacje' }).click()
  await expect(license_agreement_pl).toBeVisible()
  await expect(notice_pl).toBeVisible()

  await page.goto('/')

  await page.getByTestId('lang-picker.button').click()
  await page.getByTestId('en-lang-button').click()
  await expect(about_en).toBeVisible()
  await expect(change_pin_en).toBeVisible()
  await page.getByRole('button', { name: 'About' }).click()
  await expect(license_agreement_en).toBeVisible()
  await expect(notice_en).toBeVisible()
})

test('change pin modal', async ({ page }) => {
  const pin_input = page.getByTestId('reset-pin.PIN')
  const new_pin_input = page.getByTestId('reset-pin.NEW_PIN')
  const confirm_new_pin_input = page.getByTestId('reset-pin.NEW_PIN_CONFIRMATION')

  await page.goto('./')

  await page.getByRole('button', { name: 'Change PIN' }).click()

  await expect(pin_input).toBeVisible()
  await expect(pin_input).not.toBeEmpty()
  await expect(pin_input).toHaveCount(1)

  await expect(new_pin_input).toBeVisible()
  await expect(new_pin_input).not.toBeEmpty()
  await expect(new_pin_input).toHaveCount(1)

  await expect(confirm_new_pin_input).toBeVisible()
  await expect(confirm_new_pin_input).not.toBeEmpty()
  await expect(confirm_new_pin_input).toHaveCount(1)
})

test('fill pin input', async ({ page }) => {
  const pin_input = page.getByTestId('reset-pin.PIN')
  const new_pin_input = page.getByTestId('reset-pin.NEW_PIN')
  const confirm_new_pin_input = page.getByTestId('reset-pin.NEW_PIN_CONFIRMATION')

  await page.goto('./')

  await page.getByRole('button', { name: 'Change PIN' }).click()

  await expect(pin_input).toBeVisible()
  await expect(pin_input).not.toBeEmpty()

  await expect(new_pin_input).toBeVisible()
  await expect(new_pin_input).not.toBeEmpty()

  await expect(confirm_new_pin_input).toBeVisible()
  await expect(confirm_new_pin_input).not.toBeEmpty()

  await pin_input.locator('#pin-0').fill('1')
  await pin_input.locator('#pin-1').fill('2')
  await pin_input.locator('#pin-2').fill('3')
  await pin_input.locator('#pin-3').fill('4')
  await pin_input.locator('#pin-4').fill('5')
  await pin_input.locator('#pin-5').fill('6')

  await expect(pin_input.locator('#pin-0')).toHaveValue('1')
  await expect(pin_input.locator('#pin-1')).toHaveValue('2')
  await expect(pin_input.locator('#pin-2')).toHaveValue('3')
  await expect(pin_input.locator('#pin-3')).toHaveValue('4')
  await expect(pin_input.locator('#pin-4')).toHaveValue('5')
  await expect(pin_input.locator('#pin-5')).toHaveValue('6')

  await new_pin_input.locator('#newPin-0').fill('7')
  await new_pin_input.locator('#newPin-1').fill('8')
  await new_pin_input.locator('#newPin-2').fill('9')
  await new_pin_input.locator('#newPin-3').fill('0')
  await new_pin_input.locator('#newPin-4').fill('1')
  await new_pin_input.locator('#newPin-5').fill('2')

  await expect(new_pin_input.locator('#newPin-0')).toHaveValue('7')
  await expect(new_pin_input.locator('#newPin-1')).toHaveValue('8')
  await expect(new_pin_input.locator('#newPin-2')).toHaveValue('9')
  await expect(new_pin_input.locator('#newPin-3')).toHaveValue('0')
  await expect(new_pin_input.locator('#newPin-4')).toHaveValue('1')
  await expect(new_pin_input.locator('#newPin-5')).toHaveValue('2')

  await confirm_new_pin_input.locator('#confirmPin-0').fill('3')
  await confirm_new_pin_input.locator('#confirmPin-1').fill('4')
  await confirm_new_pin_input.locator('#confirmPin-2').fill('5')
  await confirm_new_pin_input.locator('#confirmPin-3').fill('6')
  await confirm_new_pin_input.locator('#confirmPin-4').fill('7')
  await confirm_new_pin_input.locator('#confirmPin-5').fill('8')

  await expect(confirm_new_pin_input.locator('#confirmPin-0')).toHaveValue('3')
  await expect(confirm_new_pin_input.locator('#confirmPin-1')).toHaveValue('4')
  await expect(confirm_new_pin_input.locator('#confirmPin-2')).toHaveValue('5')
  await expect(confirm_new_pin_input.locator('#confirmPin-3')).toHaveValue('6')
  await expect(confirm_new_pin_input.locator('#confirmPin-4')).toHaveValue('7')
  await expect(confirm_new_pin_input.locator('#confirmPin-5')).toHaveValue('8')
})

test('reset pin form submit disabled', async ({ page }) => {
  await page.goto('./')

  await page.getByRole('button', { name: 'Change PIN' }).click()
  await expect(page.getByRole('button', { name: 'Save' })).toBeDisabled()
})

test('reset pin form show validation errors for PIN and NEW_PIN', async ({ page }) => {
  const pin_input = page.getByTestId('reset-pin.PIN')
  const new_pin_input = page.getByTestId('reset-pin.NEW_PIN')
  const confirm_new_pin_input = page.getByTestId('reset-pin.NEW_PIN_CONFIRMATION')

  await page.goto('./')

  await page.getByRole('button', { name: 'Change PIN' }).click()

  await pin_input.locator('#pin-0').fill('1')
  await pin_input.locator('#pin-1').fill('2')
  await pin_input.locator('#pin-2').fill('3')
  await pin_input.locator('#pin-3').fill('4')
  await pin_input.locator('#pin-4').fill('5')
  await pin_input.locator('#pin-5').fill('6')

  await new_pin_input.locator('#newPin-0').fill('1')
  await new_pin_input.locator('#newPin-1').fill('2')
  await new_pin_input.locator('#newPin-2').fill('3')
  await new_pin_input.locator('#newPin-3').fill('4')
  await new_pin_input.locator('#newPin-4').fill('5')
  await new_pin_input.locator('#newPin-5').fill('6')

  await confirm_new_pin_input.locator('#confirmPin-0').focus()

  await expect(new_pin_input.locator('#newPin-feedback')).toBeVisible()
  await expect(new_pin_input.locator('#newPin-feedback')).toHaveText('New PIN must be different from the old one')
})

test('reset pin form show validation errors for NEW_PIN and NEW_PIN_CONFIRMATION', async ({ page }) => {
  const new_pin_input = page.getByTestId('reset-pin.NEW_PIN')
  const confirm_new_pin_input = page.getByTestId('reset-pin.NEW_PIN_CONFIRMATION')

  await page.goto('./')

  await page.getByRole('button', { name: 'Change PIN' }).click()

  await new_pin_input.locator('#newPin-0').fill('1')
  await new_pin_input.locator('#newPin-1').fill('1')
  await new_pin_input.locator('#newPin-2').fill('1')
  await new_pin_input.locator('#newPin-3').fill('1')
  await new_pin_input.locator('#newPin-4').fill('1')
  await new_pin_input.locator('#newPin-5').fill('1')

  await confirm_new_pin_input.locator('#confirmPin-0').fill('1')
  await confirm_new_pin_input.locator('#confirmPin-1').fill('1')
  await confirm_new_pin_input.locator('#confirmPin-2').fill('1')
  await confirm_new_pin_input.locator('#confirmPin-3').fill('1')
  await confirm_new_pin_input.locator('#confirmPin-4').fill('1')
  await confirm_new_pin_input.locator('#confirmPin-5').fill('0')

  await expect(confirm_new_pin_input.locator('#confirmPin-feedback')).toBeVisible()
  await expect(confirm_new_pin_input.locator('#confirmPin-feedback')).toHaveText(
    'New PIN and confirmation PIN must match'
  )
})
test('reset pin form show validation errors for NEW_PIN and NEW_PIN_CONFIRMATION after lang is changed to PL', async ({
  page,
}) => {
  const new_pin_input = page.getByTestId('reset-pin.NEW_PIN')
  const confirm_new_pin_input = page.getByTestId('reset-pin.NEW_PIN_CONFIRMATION')

  await page.goto('./')
  await page.getByTestId('lang-picker.button').click()
  await page.getByTestId('pl-lang-button').click()

  await page.getByRole('button', { name: 'Zmień PIN' }).click()

  await new_pin_input.locator('#newPin-0').fill('1')
  await new_pin_input.locator('#newPin-1').fill('1')
  await new_pin_input.locator('#newPin-2').fill('1')
  await new_pin_input.locator('#newPin-3').fill('1')
  await new_pin_input.locator('#newPin-4').fill('1')
  await new_pin_input.locator('#newPin-5').fill('1')

  await confirm_new_pin_input.locator('#confirmPin-0').fill('1')
  await confirm_new_pin_input.locator('#confirmPin-1').fill('1')
  await confirm_new_pin_input.locator('#confirmPin-2').fill('1')
  await confirm_new_pin_input.locator('#confirmPin-3').fill('1')
  await confirm_new_pin_input.locator('#confirmPin-4').fill('1')
  await confirm_new_pin_input.locator('#confirmPin-5').fill('0')

  await expect(confirm_new_pin_input.locator('#confirmPin-feedback')).toBeVisible()
  await expect(confirm_new_pin_input.locator('#confirmPin-feedback')).toHaveText(
    'Nowy PIN i potwierdź PIN muszą być takie same'
  )
})

test('change pin puk modal', async ({ page }) => {
  const pin_puk_input = page.getByTestId('reset-pin-puk.PUK')
  const new_pin_puk_input = page.getByTestId('reset-pin-puk.NEW_PIN')
  const confirm_new_pin_puk_input = page.getByTestId('reset-pin-puk.NEW_PIN_CONFIRMATION')

  await page.goto('./')

  await page.getByRole('button', { name: 'Forgot your key-pin?' }).click()

  await expect(pin_puk_input).toBeVisible()
  await expect(pin_puk_input).not.toBeEmpty()
  await expect(pin_puk_input).toHaveCount(1)

  await expect(new_pin_puk_input).toBeVisible()
  await expect(new_pin_puk_input).not.toBeEmpty()
  await expect(new_pin_puk_input).toHaveCount(1)

  await expect(confirm_new_pin_puk_input).toBeVisible()
  await expect(confirm_new_pin_puk_input).not.toBeEmpty()
  await expect(confirm_new_pin_puk_input).toHaveCount(1)
})

test('fill pin puk input', async ({ page }) => {
  const pin_puk_input = page.getByTestId('reset-pin-puk.PUK')
  const new_pin_puk_input = page.getByTestId('reset-pin-puk.NEW_PIN')
  const confirm_new_pin_puk_input = page.getByTestId('reset-pin-puk.NEW_PIN_CONFIRMATION')

  await page.goto('./')

  await page.getByRole('button', { name: 'Forgot your key-pin?' }).click()

  await expect(pin_puk_input).toBeVisible()
  await expect(pin_puk_input).not.toBeEmpty()

  await expect(new_pin_puk_input).toBeVisible()
  await expect(new_pin_puk_input).not.toBeEmpty()

  await expect(confirm_new_pin_puk_input).toBeVisible()
  await expect(confirm_new_pin_puk_input).not.toBeEmpty()

  await pin_puk_input.locator('#puk-0').fill('1')
  await pin_puk_input.locator('#puk-1').fill('2')
  await pin_puk_input.locator('#puk-2').fill('3')
  await pin_puk_input.locator('#puk-3').fill('4')
  await pin_puk_input.locator('#puk-4').fill('5')
  await pin_puk_input.locator('#puk-5').fill('6')
  await pin_puk_input.locator('#puk-6').fill('7')
  await pin_puk_input.locator('#puk-7').fill('8')
  await pin_puk_input.locator('#puk-8').fill('9')
  await pin_puk_input.locator('#puk-9').fill('0')
  await pin_puk_input.locator('#puk-10').fill('1')
  await pin_puk_input.locator('#puk-11').fill('2')

  await expect(pin_puk_input.locator('#puk-0')).toHaveValue('1')
  await expect(pin_puk_input.locator('#puk-1')).toHaveValue('2')
  await expect(pin_puk_input.locator('#puk-2')).toHaveValue('3')
  await expect(pin_puk_input.locator('#puk-3')).toHaveValue('4')
  await expect(pin_puk_input.locator('#puk-4')).toHaveValue('5')
  await expect(pin_puk_input.locator('#puk-5')).toHaveValue('6')
  await expect(pin_puk_input.locator('#puk-6')).toHaveValue('7')
  await expect(pin_puk_input.locator('#puk-7')).toHaveValue('8')
  await expect(pin_puk_input.locator('#puk-8')).toHaveValue('9')
  await expect(pin_puk_input.locator('#puk-9')).toHaveValue('0')
  await expect(pin_puk_input.locator('#puk-10')).toHaveValue('1')
  await expect(pin_puk_input.locator('#puk-11')).toHaveValue('2')

  await new_pin_puk_input.locator('#newPin-0').fill('7')
  await new_pin_puk_input.locator('#newPin-1').fill('8')
  await new_pin_puk_input.locator('#newPin-2').fill('9')
  await new_pin_puk_input.locator('#newPin-3').fill('0')
  await new_pin_puk_input.locator('#newPin-4').fill('1')
  await new_pin_puk_input.locator('#newPin-5').fill('2')

  await expect(new_pin_puk_input.locator('#newPin-0')).toHaveValue('7')
  await expect(new_pin_puk_input.locator('#newPin-1')).toHaveValue('8')
  await expect(new_pin_puk_input.locator('#newPin-2')).toHaveValue('9')
  await expect(new_pin_puk_input.locator('#newPin-3')).toHaveValue('0')
  await expect(new_pin_puk_input.locator('#newPin-4')).toHaveValue('1')
  await expect(new_pin_puk_input.locator('#newPin-5')).toHaveValue('2')

  await confirm_new_pin_puk_input.locator('#confirmPin-0').fill('3')
  await confirm_new_pin_puk_input.locator('#confirmPin-1').fill('4')
  await confirm_new_pin_puk_input.locator('#confirmPin-2').fill('5')
  await confirm_new_pin_puk_input.locator('#confirmPin-3').fill('6')
  await confirm_new_pin_puk_input.locator('#confirmPin-4').fill('7')
  await confirm_new_pin_puk_input.locator('#confirmPin-5').fill('8')

  await expect(confirm_new_pin_puk_input.locator('#confirmPin-0')).toHaveValue('3')
  await expect(confirm_new_pin_puk_input.locator('#confirmPin-1')).toHaveValue('4')
  await expect(confirm_new_pin_puk_input.locator('#confirmPin-2')).toHaveValue('5')
  await expect(confirm_new_pin_puk_input.locator('#confirmPin-3')).toHaveValue('6')
  await expect(confirm_new_pin_puk_input.locator('#confirmPin-4')).toHaveValue('7')
  await expect(confirm_new_pin_puk_input.locator('#confirmPin-5')).toHaveValue('8')
})

test('reset pin puk form submit disabled', async ({ page }) => {
  await page.goto('./')

  await page.getByRole('button', { name: 'Forgot your key-pin?' }).click()
  await expect(page.getByRole('button', { name: 'Save' })).toBeDisabled()
})

test('reset pin puk form show validation errors for NEW_PIN and NEW_PIN_CONFIRMATION', async ({ page }) => {
  const new_pin_puk_input = page.getByTestId('reset-pin-puk.NEW_PIN')
  const confirm_new_pin_puk_input = page.getByTestId('reset-pin-puk.NEW_PIN_CONFIRMATION')

  await page.goto('./')

  await page.getByRole('button', { name: 'Forgot your key-pin?' }).click()

  await new_pin_puk_input.locator('#newPin-0').fill('1')
  await new_pin_puk_input.locator('#newPin-1').fill('1')
  await new_pin_puk_input.locator('#newPin-2').fill('1')
  await new_pin_puk_input.locator('#newPin-3').fill('1')
  await new_pin_puk_input.locator('#newPin-4').fill('1')
  await new_pin_puk_input.locator('#newPin-5').fill('1')

  await confirm_new_pin_puk_input.locator('#confirmPin-0').fill('1')
  await confirm_new_pin_puk_input.locator('#confirmPin-1').fill('1')
  await confirm_new_pin_puk_input.locator('#confirmPin-2').fill('1')
  await confirm_new_pin_puk_input.locator('#confirmPin-3').fill('1')
  await confirm_new_pin_puk_input.locator('#confirmPin-4').fill('1')
  await confirm_new_pin_puk_input.locator('#confirmPin-5').fill('0')

  await expect(confirm_new_pin_puk_input.locator('#confirmPin-feedback')).toBeVisible()
  await expect(confirm_new_pin_puk_input.locator('#confirmPin-feedback')).toHaveText(
    'New PIN and confirmation PIN must match'
  )
})

test('reset pin puk form show validation errors for NEW_PIN and NEW_PIN_CONFIRMATION after lang is changed to PL', async ({
  page,
}) => {
  const new_pin_puk_input = page.getByTestId('reset-pin-puk.NEW_PIN')
  const confirm_new_pin_puk_input = page.getByTestId('reset-pin-puk.NEW_PIN_CONFIRMATION')

  await page.goto('./')
  await page.getByTestId('lang-picker.button').click()
  await page.getByTestId('pl-lang-button').click()

  await page.getByRole('button', { name: 'Zapomniałeś pin klucza?' }).click()

  await new_pin_puk_input.locator('#newPin-0').fill('1')
  await new_pin_puk_input.locator('#newPin-1').fill('1')
  await new_pin_puk_input.locator('#newPin-2').fill('1')
  await new_pin_puk_input.locator('#newPin-3').fill('1')
  await new_pin_puk_input.locator('#newPin-4').fill('1')
  await new_pin_puk_input.locator('#newPin-5').fill('1')

  await confirm_new_pin_puk_input.locator('#confirmPin-0').fill('1')
  await confirm_new_pin_puk_input.locator('#confirmPin-1').fill('1')
  await confirm_new_pin_puk_input.locator('#confirmPin-2').fill('1')
  await confirm_new_pin_puk_input.locator('#confirmPin-3').fill('1')
  await confirm_new_pin_puk_input.locator('#confirmPin-4').fill('1')
  await confirm_new_pin_puk_input.locator('#confirmPin-5').fill('0')

  await expect(confirm_new_pin_puk_input.locator('#confirmPin-feedback')).toBeVisible()
  await expect(confirm_new_pin_puk_input.locator('#confirmPin-feedback')).toHaveText(
    'Nowy PIN i potwierdź PIN muszą być takie same'
  )
})
